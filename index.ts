const haystack: string = "sadbutsad", needle = "sadbutsad";
// Output: 0

// const haystack: string = "leetcode", needle = "leeto";
// Output: -1



function strStr ( haystack: string, needle: string ) {
  // console.log(haystack.indexOf(needle));
  // return haystack.indexOf(needle);

  const arr = haystack.split(needle);
  // console.log(arr);
  if (arr.length > 1) {
      return arr[0]!.length;
  }
  return -1;



  // for ( let i: number = 0; i < haystack.length; i++ ) {
  //   console.log(haystack.substring(i, needle.length + i), i);
  //   console.log(haystack.substring(i, needle.length + i) === needle);
  //   if (haystack.substring(i, needle.length + i) === needle) {
  //     return i;
  //   }
  // }

  // return -1;

};

strStr( haystack, needle );