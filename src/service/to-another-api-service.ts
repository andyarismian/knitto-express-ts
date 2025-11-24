export class toAnotherApiService {
    static getData(){
        const url = "https://www.whenisthenextmcufilm.com/api"
        return fetch(url)
            .then(response => response.json())
            .catch(err => { throw err; });
    }
}