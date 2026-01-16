function breadTitle(bread,title) {
    if (title.length > 8) {
        document.getElementById(bread).innerHTML = title.substring(0,4) + "..." + title.substring(title.length-4,title.length);
    }
}