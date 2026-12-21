const errorLogger = (msg: string, error: Error) => {
    console.error(msg);
    if (import.meta.env.DEV) console.error(error);
}

export default errorLogger;