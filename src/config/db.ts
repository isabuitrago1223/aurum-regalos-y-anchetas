import mysql from 'mysql2/promise';
import { initialProducts } from '../utils/initialData.js';

// Credenciales de la base de datos
const host = process.env.DB_HOST;
const port = parseInt(process.env.DB_PORT || '3306', 10);
const user = process.env.DB_USER;
const password = process.env.DB_PASSWORD;
const database = process.env.DB_NAME;

export class Database {
  private static pool: mysql.Pool | null = null;
  public static isUsingMysql = false;

  public static async init(): Promise<void> {
    // Si no se han configurado credenciales mínimas
    if (!host || !user) {
      throw new Error(
        'No se encontraron las credenciales de MySQL en el archivo .env'
      );
    }

    try {
      console.log(
        `🔌 [DB] Intentando conectar a la base de datos MySQL en ${host}:${port}...`
      );

      const connectionConfig = {
        host,
        port,
        user,
        password,
        connectTimeout: 5000,
      };

      // Conexión temporal para crear la base de datos
      const tempConnection = await mysql.createConnection(connectionConfig);

      if (database) {
        await tempConnection.query(`
          CREATE DATABASE IF NOT EXISTS \`${database}\`
          DEFAULT CHARACTER SET utf8mb4
          COLLATE utf8mb4_unicode_ci;
        `);
      }

      await tempConnection.end();

      // Crear Pool de conexiones
      this.pool = mysql.createPool({
        ...connectionConfig,
        database,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      });

      const connection = await this.pool.getConnection();

      console.log(
        `✅ [DB] Conectado exitosamente a la base de datos "${database}"`
      );

      this.isUsingMysql = true;

      connection.release();

      // Crear tabla e insertar datos iniciales
      await this.createTableAndSeed();
    } catch (error: any) {
      console.error(
        '❌ Error al conectar con MySQL:',
        error.message
      );
      throw error;
    }
  }

  private static async createTableAndSeed(): Promise<void> {
  if (!this.pool) return;

  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      price DECIMAL(10,2) NOT NULL,
      image VARCHAR(1000) NOT NULL,
      category VARCHAR(50) NOT NULL,
      tags JSON NOT NULL
    ) ENGINE=InnoDB
    DEFAULT CHARSET=utf8mb4
    COLLATE=utf8mb4_unicode_ci;
  `;

  await this.pool.query(createTableQuery);

  const [rows]: any = await this.pool.query(
    'SELECT COUNT(*) AS count FROM products'
  );

  const count = rows[0].count;

  if (count === 0) {
    console.log('📦 Insertando productos iniciales...');

    for (const product of initialProducts) {
      await this.pool.query(
        `INSERT INTO products
        (name, description, price, image, category, tags)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
          product.name,
          product.description,
          product.price,
          product.image,
          product.category,
          JSON.stringify(product.tags)
        ]
      );
    }

    console.log('✅ Productos iniciales insertados correctamente.');
   }
}

public static async query<T = any>(
  sql: string,
  params?: any[]
): Promise<T> {
  if (!this.pool) {
    throw new Error('La base de datos no está inicializada.');
  }

  const [results] = await this.pool.query(sql, params);

  return results as T;
}
}
