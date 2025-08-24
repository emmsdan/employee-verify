export const mapVineErrorToFormikError = (error: any) => {
    const formikErrors: any = {
        count: 0
    }

    if (error) {
        for (const data of error) {
            formikErrors[data.field] = data.message
            formikErrors.count++
        }
    }

    return formikErrors
}
