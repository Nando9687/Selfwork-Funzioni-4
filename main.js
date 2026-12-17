function palindroma(str) {
    let parola = str.replace(/\W/g, "").toLowerCase();
    let invertita = "";

    for (let i = parola.length - 1; i >= 0; i--) {
        invertita = invertita + parola[i];
    }

    if (parola == invertita) {
        return true;
    } else {
        return false;
    }
}

console.log(palindroma("i topi non avevano nipoti"));
console.log(palindroma("Anna"));
console.log(palindroma("ciao a tutti"));
