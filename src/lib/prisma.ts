import { PrismaClient } from "@prisma/client";
import { createClient } from "@libsql/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as unknown as {
	prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
	const log: ("warn" | "error")[] =
		process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"];

	const databaseUrl = process.env.TURSO_DATABASE_URL;
	const authToken = process.env.TURSO_AUTH_TOKEN;

	// Production: connect to Turso
	if (databaseUrl && authToken) {
		const libsql = createClient({
			url: databaseUrl,
			authToken,
		});

		const adapter = new PrismaLibSQL(libsql);

		return new PrismaClient({
			adapter,
			log,
		});
	}

	// Local development: use the existing SQLite database
	return new PrismaClient({ log });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
	globalForPrisma.prisma = prisma;
}
