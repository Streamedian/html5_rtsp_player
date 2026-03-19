export const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

export const CPU_CORES = navigator.hardwareConcurrency || 4;