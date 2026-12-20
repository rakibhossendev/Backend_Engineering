declare global{
    interface ErrorConstructor{
        captureStackTrace(target: Object, constructorOpt?: Function ): void
    }
}

export {}