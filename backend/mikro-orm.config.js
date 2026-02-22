import { MySqlDriver } from '@mikro-orm/mysql';

/** @type {import('@mikro-orm/core').Options} */
export default {
  driver: MySqlDriver,
  host: 'localhost',
  port: 3306,
  dbName: 'noman',
  user: 'admin',
  password: 'admin',
  entities: ['./src/**/*.entity.js'],
  migrations: {
    path: './src/migrations',
  },
  discovery: {
    warnWhenNoEntities: false,
  },
  debug: true,
};
