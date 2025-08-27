function objectToRecord(targetObj: object){
    let resultRecord: Record<string, string> = {};
    Object.keys(targetObj).forEach((key: string) => {
        resultRecord[key] = Reflect.get(targetObj, key).toString();
    });

    return resultRecord;
}

export default objectToRecord;