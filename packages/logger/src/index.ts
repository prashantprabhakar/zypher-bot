export function logInfo(msg: string) {
  console.log(`ℹ️  ${msg}`);
}

export function logError(msg: string, err?: unknown) {
  console.error(`❌ ${msg}`, err);
}
