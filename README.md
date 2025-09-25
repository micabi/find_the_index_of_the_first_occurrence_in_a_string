# 文字列Aの中に文字列Bが含まれる場合、それは何文字目からか

ただし、複数含まれる場合は最初の値を、含まれない場合は-1とする。

```typescript
const haystack: string = "sadbutsad", needle = "sad";
// Output: 0

const haystack: string = "leetcode", needle = "leeto"
// Output: -1
```

substring(startIndex, endEndex)を使ってneedleの文字数分ずつ取り出していく方法。

```typescript
function strStr ( haystack: string, needle: string ): number {

  for ( let i: number = 0; i < haystack.length; i++ ) {

    if (haystack.substring(i, needle.length + i) === needle) {
      return i;
    }

  }

  return -1;
}
```

haystackをneedleで分割して配列に収める。
needleが含まれると2つ以上の要素が取り出される。
分割された最初の要素の長さがneedleが始まるインデックスとなる。
含まれないと分割されずhaystackそのものが1つの要素に収まる。

```typescript
function strStr ( haystack: string, needle: string ): number {

  const arr = haystack.split(needle);

  if (arr.length > 1) {
      return arr[0]!.length;
  }
  return -1;

}
```

ビルトイン関数

```typescript
function strStr ( haystack: string, needle: string ): number {
  return haystack.indexOf(needle);
}
```