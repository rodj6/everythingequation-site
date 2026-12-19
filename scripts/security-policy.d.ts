export declare const HEADER_MARKER: string;
export declare const FRAME_SOURCES: string[];
export declare function contentSecurityPolicy(
  hashes?: string[],
  options?: { development?: boolean }
): string;
export declare function browserHeaders(options?: {
  development?: boolean;
}): Array<{ key: string; value: string }>;
