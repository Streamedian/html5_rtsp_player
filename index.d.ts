export as namespace Streamedian;

export interface StreamedianPlayerOptions {
    modules?: Array<{
        client?: any;
        transport?: {
            constructor: any;
        };
    }>;
    errorHandler?: (error: any) => void;
    infoHandler?: (info: any) => void;
    dataHandler?: (data: ArrayBuffer, prefix: string) => void;
    queryCredentials?: () => Promise<{ user: string; password: string }>;
    bufferDuration?: number;
    continuousFileLength?: number;
    eventFileLength?: number;
    redirectNativeMediaErrors?: boolean;
    url?: string;
    type?: string;
}

export interface MediaError {
    code: number;
    message: string;
}

export interface StreamInfo {
    url: string;
    width?: number;
    height?: number;
}

export class WSPlayer {
    constructor(node: string | HTMLVideoElement, opts: StreamedianPlayerOptions);

    player: HTMLVideoElement;

    bufferDuration: number;

    start(): void;

    stop(): void;

    destroy(): Promise<void>;

    setSource(url: string, type: string): Promise<void>;

    isPlaying(): boolean;

    error(err?: number): MediaError;

    info(inf?: any): void;

    mediadata(data: ArrayBuffer, prefix: string): void;

    static canPlayWithModules(mimeType: string, modules: any[]): boolean;

    static canPlay(resource: { type: string; src: string }): boolean;

    canPlayUrl(src: string): boolean;
}

export class StreamType {
    static get HLS(): string;
    static get RTSP(): string;
    static isSupported(type: string): boolean;
    static fromUrl(url: string): string | null;
    static fromMime(mime: string): string | null;
}

export function createPlayer(node: string | HTMLVideoElement, opts: StreamedianPlayerOptions): WSPlayer;

export default WSPlayer;
