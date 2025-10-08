function linearSearch(array, target) {
    for (let i = 0; i < array.length; i++) {
      if (array[i] === target) {
        return i; // return the index where target is found
      }
    }
    return -1; // if target is not found
  }
  