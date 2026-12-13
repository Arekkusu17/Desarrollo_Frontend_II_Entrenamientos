export function appUrl(path) {
    return new URL(path, document.baseURI).href;
}
