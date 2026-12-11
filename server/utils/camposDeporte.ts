import { Prisma } from "@prisma/client";
import {
	FUTBOL_POSICIONES,
	FUTBOL_PIE_DOMINANTE,
	FUTBOL_NIVEL_COMPETENCIA,
	FUTBOL_ATRIBUTOS,
	BOXEO_CATEGORIAS_PESO,
	BOXEO_GUARDIA,
	BOXEO_ESTILO,
	BOXEO_MODALIDAD,
} from "#shared/utils/camposDeporte";

const MAX_TEXTO_CORTO = 200;
const MAX_TEXTO_LARGO = 2000;

type TipoCampo =
	| { tipo: "lista"; opciones: readonly string[] }
	| { tipo: "multilista"; opciones: readonly string[] }
	| { tipo: "numero" }
	| { tipo: "texto"; max: number };

interface DefCampo {
	etiqueta: string;
	requerido: boolean;
	def: TipoCampo;
}

// Allowlist por deporte: cualquier clave fuera de estas se descarta al persistir (incluye
// claves "huérfanas" de un deporte seleccionado antes en el mismo formulario).
const CAMPOS_POR_DEPORTE: Record<string, Record<string, DefCampo>> = {
	Fútbol: {
		posicionPrincipal: { etiqueta: "posición principal", requerido: true, def: { tipo: "lista", opciones: FUTBOL_POSICIONES } },
		posicionSecundaria: { etiqueta: "posición secundaria", requerido: false, def: { tipo: "lista", opciones: FUTBOL_POSICIONES } },
		pieDominante: { etiqueta: "pie dominante", requerido: true, def: { tipo: "lista", opciones: FUTBOL_PIE_DOMINANTE } },
		clubActual: { etiqueta: "club actual", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_CORTO } },
		nivelCompetencia: { etiqueta: "categoría/nivel de competencia", requerido: true, def: { tipo: "lista", opciones: FUTBOL_NIVEL_COMPETENCIA } },
		saltoVertical: { etiqueta: "salto vertical", requerido: true, def: { tipo: "numero" } },
		atributosDestacados: { etiqueta: "atributos destacados", requerido: true, def: { tipo: "multilista", opciones: FUTBOL_ATRIBUTOS } },
		otrasCualidades: { etiqueta: "otras cualidades", requerido: false, def: { tipo: "texto", max: MAX_TEXTO_CORTO } },
		trayectoriaClubes: { etiqueta: "trayectoria de clubes", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_LARGO } },
		logrosTitulos: { etiqueta: "logros y títulos", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_LARGO } },
		reconocimientosIndividuales: { etiqueta: "reconocimientos individuales", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_LARGO } },
		estadisticasUltimaTemporada: { etiqueta: "estadísticas de la última temporada", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_LARGO } },
		convocatoriasSelecciones: { etiqueta: "convocatorias/selecciones", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_LARGO } },
	},
	Boxeo: {
		categoriaPeso: { etiqueta: "categoría de peso", requerido: true, def: { tipo: "lista", opciones: BOXEO_CATEGORIAS_PESO } },
		guardia: { etiqueta: "guardia", requerido: true, def: { tipo: "lista", opciones: BOXEO_GUARDIA } },
		gimnasioClubEntrenador: { etiqueta: "gimnasio/club y entrenador", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_CORTO } },
		estiloPelea: { etiqueta: "estilo de pelea", requerido: true, def: { tipo: "lista", opciones: BOXEO_ESTILO } },
		modalidad: { etiqueta: "modalidad", requerido: true, def: { tipo: "lista", opciones: BOXEO_MODALIDAD } },
		record: { etiqueta: "récord", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_CORTO } },
		federacionLiga: { etiqueta: "federación/liga", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_CORTO } },
		convocatoriasLogrosRankings: { etiqueta: "convocatorias, logros y rankings", requerido: true, def: { tipo: "texto", max: MAX_TEXTO_LARGO } },
	},
	// "Otros": solo un texto libre opcional (decisión 2026-12-01, revisión de código de la 1.8).
	Otros: {
		nombreDeporte: { etiqueta: "deporte que practicas", requerido: false, def: { tipo: "texto", max: MAX_TEXTO_CORTO } },
	},
};

function esVacio(v: unknown): boolean {
	return (
		v === undefined ||
		v === null ||
		(typeof v === "string" && v.trim() === "") ||
		(Array.isArray(v) && v.length === 0)
	);
}

function invalido(etiqueta: string): never {
	throw createError({ statusCode: 400, message: `El campo "${etiqueta}" tiene un valor no válido.` });
}

function normalizarValor(valor: unknown, campo: DefCampo): unknown {
	const { def, etiqueta } = campo;
	switch (def.tipo) {
		case "lista":
			if (typeof valor !== "string" || !def.opciones.includes(valor)) invalido(etiqueta);
			return valor;
		case "multilista":
			if (!Array.isArray(valor) || !valor.every((v) => typeof v === "string" && def.opciones.includes(v))) invalido(etiqueta);
			return [...new Set(valor as string[])];
		case "numero": {
			const n = typeof valor === "number" ? valor : Number(String(valor).trim());
			if (!Number.isFinite(n) || n <= 0) invalido(etiqueta);
			return n;
		}
		case "texto": {
			if (typeof valor !== "string" && typeof valor !== "number") invalido(etiqueta);
			const s = String(valor).trim();
			if (s.length > def.max) {
				throw createError({ statusCode: 400, message: `El campo "${etiqueta}" supera los ${def.max} caracteres.` });
			}
			return s;
		}
	}
}

/**
 * Valida y sanea `camposEspecificos` para el deporte dado.
 * - Fútbol/Boxeo: exige los campos obligatorios, valida listas fijas/tipos y descarta claves desconocidas.
 * - Otros: solo conserva `nombreDeporte` (opcional).
 * - Ciclismo, Patinaje y deportes legados: no tienen campos específicos (AC #5) → `null`.
 * Devuelve el objeto saneado, o `null` si no hay nada que guardar.
 */
export function validarCamposDeporte(deporteNombre: string, campos: unknown): Record<string, unknown> | null {
	const defs = CAMPOS_POR_DEPORTE[deporteNombre];
	if (!defs) return null;

	if (campos !== undefined && campos !== null && (typeof campos !== "object" || Array.isArray(campos))) {
		throw createError({ statusCode: 400, message: "Los campos del deporte tienen un formato no válido." });
	}
	const entrada = (campos ?? {}) as Record<string, unknown>;

	const faltantes = Object.entries(defs)
		.filter(([clave, c]) => c.requerido && esVacio(entrada[clave]))
		.map(([, c]) => c.etiqueta);
	if (faltantes.length > 0) {
		throw createError({ statusCode: 400, message: `Faltan campos de ${deporteNombre.toLowerCase()}: ${faltantes.join(", ")}` });
	}

	const saneado: Record<string, unknown> = {};
	for (const [clave, campo] of Object.entries(defs)) {
		const valor = entrada[clave];
		if (esVacio(valor)) continue;
		saneado[clave] = normalizarValor(valor, campo);
	}
	return Object.keys(saneado).length > 0 ? saneado : null;
}

/** ¿El deporte tiene campos específicos obligatorios? (Fútbol/Boxeo sí; Otros, Ciclismo, Patinaje y legados no). */
export function exigeCamposDeporte(deporteNombre: string): boolean {
	return Object.values(CAMPOS_POR_DEPORTE[deporteNombre] ?? {}).some((c) => c.requerido);
}

/** ¿Llegó al menos un valor no vacío en `camposEspecificos`? */
export function tieneCamposDeporte(campos: unknown): boolean {
	if (campos === null || typeof campos !== "object") return campos !== undefined && campos !== null;
	return Object.values(campos as Record<string, unknown>).some((v) => !esVacio(v));
}

/** Prisma no acepta `null` literal en una columna `Json?`: hay que usar `Prisma.DbNull`. */
export function aJsonNullable(valor: Record<string, unknown> | null): Prisma.InputJsonValue | typeof Prisma.DbNull {
	return valor === null ? Prisma.DbNull : (valor as Prisma.InputJsonValue);
}
