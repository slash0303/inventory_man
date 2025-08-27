import objectToRecord from "utils/objectToRecord";

async function getData(url: string, params: object | null): Promise<Response>{
    let paramString: string = "";
    if(params){
        const paramsRecord: Record<string, string> = objectToRecord(params);
        paramString = new URLSearchParams(paramsRecord).toString();
    }

    const response: Response = await fetch(url + "?" + paramString);

    return new Promise((resolve, reject)=>{
        if(response.ok){
            resolve(response);
        }
        else{
            reject();
        }
    });
}

export default getData;