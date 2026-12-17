export function personUpdate(data) {
    if (data.gender === 'female') {
        delete data.age;
    }
    if (data.gender === 'male' && !('income' in data)) {
        data.income = 100000;
    }
    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const fields = Object.keys(obj1).concat(
        Object.keys(obj2),
        Object.keys(obj3),
    );
    return fields.sort();
}

function copyObject(obj) {
    const copy = Array.isArray(obj) ? [] : {};
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const value = obj[key];
        if (value !== null && typeof value === 'object') {
            copy[key] = copyObject(value);
        } else {
            copy[key] = value;
        }
    }
    return copy;
}

export function objectClone(obj, count) {
    const result = [];
    for (let i = 0; i < count; i++) {
        const copy = copyObject(obj);
        copy.id = i;
        result.push(copy);
    }
    return result;
}
