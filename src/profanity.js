import filter from 'leo-profanity'

export const maskProfanity = (text) => filter.clean(text)