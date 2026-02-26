import { Options } from '@mikro-orm/core';
import { MySqlDriver } from '@mikro-orm/mysql';

const config: Options<MySqlDriver> = {
  driver: MySqlDriver,
  host: 'localhost',
  port: 3306,
  dbName: 'noman',
  user: 'admin',
  password: 'admin',
  entities: ['./src/**/*.entity.ts'],
  migrations: {
    path: './src/migrations',
  },
  discovery: {
    warnWhenNoEntities: false,
  },
  debug: true,
};

export default config;
