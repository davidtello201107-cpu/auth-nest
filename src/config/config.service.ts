import { Injectable } from '@nestjs/common';
import { ConfigKey } from './config.key';
import * as fs from 'fs';
import * as dotenv from 'dotenv';

@Injectable()
export class ConfigService {
  private readonly envConfig: Record<string, string>;

  constructor() {
    const envFile =
      process.env.NODE_ENV === 'production'
        ? '.env.production'
        : '.env.development';

    const envPath = `${process.cwd()}/${envFile}`;

    if (!fs.existsSync(envPath)) {
      console.error(`No se encontró el archivo ${envFile}`);
      process.exit(1);
    }

    this.envConfig = dotenv.parse(fs.readFileSync(envPath));
  }

  get(key: ConfigKey): string {
    return this.envConfig[key];
  }
}