export const COMMON_PASSWORDS: readonly string[] = [
  "123456","password","123456789","12345678","12345","1234567","1234567890",
  "qwerty","abc123","password1","111111","iloveyou","admin","welcome",
  "monkey","dragon","master","sunshine","princess","letmein","654321",
  "superman","michael","shadow","qwerty123","batman","trustno1","pass",
  "hello","charlie","donald","password123","qwertyuiop","123321","666666",
  "121212","1q2w3e4r","starwars","baseball","football","soccer","hockey",
  "access","secret","jordan","hunter","ranger","harley","dakota","cookie",
  "cheese","butter","coffee","summer","winter","spring","autumn","flower",
  "ashley","jessica","andrew","thomas","george","joshua","daniel","robert",
  "maggie","pepper","buster","ginger","tigger","zxcvbn","asdfgh","qazwsx",
  "passw0rd","p@ssword","p@ssw0rd","pa$$word","admin123","root","toor",
  "test","guest","user","login","pass123","abc1234","1234abcd","monkey123",
  "mustang","mercedes","ferrari","porsche","corvette","camaro","matrix",
  "nintendo","playstation","xbox360","pokemon","minecraft","roblox",
  "iloveyou1","iloveyou2","abc","password2","password3","football1",
  "liverpool","chelsea","arsenal","manchester","barcelona","juventus",
  "qwerty1","111222","123123","321321","555555","777777","999999","000000",
  "11111111","22222222","55555555","99999999","00000000","12341234",
];

export function isCommonPassword(password: string): boolean {
  if (!password) return false;
  const lower = password.toLowerCase().trim();
  return COMMON_PASSWORDS.some(
    (common) => lower === common || lower.includes(common)
  );
}
