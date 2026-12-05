export const platforms = [
  {name:'LeetCode', mark:'LC', count:500, url:'https://leetcode.com/u/SujiGayatri/'},
  {name:'GeeksforGeeks', mark:'GfG', count:500, url:'https://www.geeksforgeeks.org/profile/22a91alexn?tab=overview'},
  {name:'CodeChef', mark:'Chef', count:1000, url:'https://www.codechef.com/users/sujigayatri'},
]

export const solved = platforms.reduce((total, platform) => total + platform.count, 0)
export const formatSolved = count => count.toLocaleString('en-US') + '+'
