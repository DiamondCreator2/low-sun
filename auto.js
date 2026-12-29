// Auto ride: a setting, kept in the browser. on: he rides by himself (drive in play.js), and a key held down takes over
const KEY='low-sun-auto';
export const auto={on:(()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}})(),set(x){this.on=x;try{localStorage.setItem(KEY,x?'1':'0')}catch(e){}}};
