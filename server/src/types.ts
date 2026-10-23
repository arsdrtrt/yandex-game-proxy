export interface AppConfig {
  port: number;
  host: string;
  logLevel: string;
  proxySecret: string;
  gameHost: string;
  exitHost: string;
  exitUuid: string;
  requireSignature: boolean;
  signSecret: string;
}
