
// exp1
let a = 5;
let exp1 = ((4 + 5) && "abc" || false + "test") * (a-- || --a) || (false && (++a + 1)) * "end";
// (4+5)=9 -> 9 && "abc" => "abc"
// false+"test" => "falsetest" ; "abc" || "falsetest" => "abc"
// a-- =>5 (a=4) ; 5||--a =>5 ; "abc"*5 => NaN ; false&&... => false => NaN
// NaN||NaN => NaN
// exp1 = NaN ; a = 4

// exp2
a = 5;
let exp2 = 10 * ("foo" && 5 + (++a) || "bar") && (false + "test") || 0 && true;
// ++a=6 ; 5+6=11 ; "foo"&&11 =>11 ; 10*11=110 ; false+"test"=>"falsetest" ; 110&&"falsetest" => "falsetest"
// 0&&true =>0 ; "falsetest"||0 => "falsetest"
// exp2 = "falsetest" ; a = 6

// exp3
a = 5;
let exp3 = 3 + (a-- || "start") * 4 && (--a + "value") * (1 + 2) + "result";
// a--=5(a=4) ; 5||...=>5 ; 5*4=20 ; 3+20=23 ; --a=3 ; "3value"*3 => NaN ; 23&&NaN => NaN ; NaN+"result" => "NaNresult"
// exp3 = "NaNresult" ; a = 3

// exp4
a = 5;
let exp4 = "hello" * (++a + true) || (2 + 3 * "abc") * (0 + 1) + "xyz" && 0;
// ++a=6 ; true->1 ; 6+1=7 ; "hello"*7 => NaN ; 3*"abc"=>NaN ; 2+NaN=>NaN ; NaN*1=>NaN ; NaN+"xyz"=>"NaNxyz" ; "NaNxyz"&&0=>0 ; NaN||0=>0
// exp4 = 0 ; a = 6

// exp5
a = 5;
let exp5 = (true || (0 + 1) * "test" && 4) || (false && 3 + "value") * a-- + 2;
// true||... => true (short-circuit)
// exp5 = true ; a = 5

// exp6
a = 5;
let exp6 = ++a + "abc" && (4 * 2) + 3 || (0 + 1) && (3 * "hello") || a--;
// ++a=6 ; 6+"abc" => "6abc" ; (4*2)+3=11 ; "6abc"&&11 =>11 ; 11||(...) =>11
// exp6 = 11 ; a = 5

// exp7
a = 5;
let exp7 = ("foo" + 5) * (++a + true) || 2 * 3 + (true + 2) || "result";
// "foo5" * 7 => NaN ; 2*3=6 ; true+2=3 ; 6+3=9 ; NaN||9 =>9
// exp7 = 9 ; a = 6

// exp8
a = 5;
let exp8 = (0 + 1) && (true + 0) || (false + "test") * 4 && 3 + 2 || "value";
// 1 && 1 =>1 ; 1||... =>1
// exp8 = 1 ; a = 5

// exp9
a = 5;
let exp9 = 3 * "abc" + (true + 1) || (++a + "test") && (3 + "result") || null;
// 3*"abc"=>NaN ; true+1=2 ; NaN+2=>NaN ; (++a+"test") -> "6test" ; (3+"result") -> "3result" ; "6test"&&"3result" => "3result" ; NaN||"3result" => "3result"
// exp9 = "3result" ; a = 6

// exp10
a = 5;
let exp10 = (++a + false) && "start" || 0 + 1 && "value" || 5 * "end" && a++;
// ++a=6 ; false->0 ; 6+0=6 ; 6&&"start" => "start" ; so overall => "start"
// exp10 = "start" ; a = 6

// exp11
a = 5;
let exp11 = (false && "hello") + (a++ || 3 + "test") * 4 || 5 * "abc" && 0;
// false&&"hello"=>false (falsy) => false + (...) => 0 + (...) numeric addition
// a++ =>5 (a=6) ; 5 || (3+"test") =>5 ; 5*4=20 ; 0+20=20 ; RHS 5*"abc"=>NaN ; NaN&&0 => NaN (falsy) ; 20||NaN =>20
// exp11 = 20 ; a = 6

// exp12
a = 5;
let exp12 = "hello" * (true + 0) + 2 || (false + 1) * 3 && "result" || 4 + "test";
// true+0=1 ; "hello"*1 => NaN ; NaN+2 => NaN ; (false+1)=1 ; 1*3=3 ; 3&&"result" => "result" ; NaN||"result" => "result"
// exp12 = "result" ; a = 5

// exp13
a = 5;
let exp13 = 5 * (a++ || false) + 2 && (false + "test") || 3 * "end" && 4;
// a++=5 (a=6) ; 5||false=>5 ; 5*5=25 ; 25+2=27 ; (false+"test") => "falsetest" (truthy) ; 27&&"falsetest" => "falsetest" ; RHS NaN&&4 => NaN ; "falsetest"||NaN => "falsetest"
// exp13 = "falsetest" ; a = 6

// exp14
a = 5;
let exp14 = (false + "abc") * 2 || (--a + 1) * "start" + 3 && 4 || "end";
// false+"abc" => "falseabc" ; *2 => NaN ; --a=4 ; 4+1=5 ; 5*"start" => NaN ; NaN+3 => NaN ; NaN&&4 => NaN ; NaN||"end" => "end"
// exp14 = "end" ; a = 4

// exp15
a = 5;
let exp15 = (0 + "foo") * 3 + (true && "result") || "start" + (++a + 1) * 4;
// 0+"foo" => "0foo" ; *3 => NaN ; true&&"result" => "result" ; NaN + "result" => "NaNresult" (string) ; left truthy => overall => "NaNresult"
// exp15 = "NaNresult" ; a = 5

// exp16
a = 5;
let exp16 = 2 * "end" || (false && true) || "start" + (--a + 2) * 5 && null;
// 2*"end"=>NaN ; false&&true=>false ; --a=4 ; 4+2=6 ; 6*5=30 ; "start"+30 => "start30" ; "start30"&&null => null ; NaN||false||null => null
// exp16 = null ; a = 4

// exp17
a = 5;
let exp17 = 3 + 2 * ("test" + a--) && (false + 3) * 5 || 0 + "value" && 4;
// a--=5 (a=4) ; "test5" ; 2*"test5" => NaN ; 3+NaN => NaN ; (false+3)=3 ; 3*5=15 ; NaN&&15 => NaN ; 0+"value"=>"0value" truthy ; "0value"&&4 =>4 ; NaN||4 =>4
// exp17 = 4 ; a = 4

// exp18
a = 5;
let exp18 = "start" && (false || 2 * "end") || (++a + 1) * 3 + "result" && 0;
// false||2*"end" => NaN ; "start"&&NaN => NaN ; ++a=6 ; 6+1=7 ; 7*3=21 ; 21+"result" => "21result" ; "21result"&&0 => 0 ; NaN||0 => 0
// exp18 = 0 ; a = 6

// exp19
a = 5;
let exp19 = ((5 + 1) && "foo") || (++a + 2) * (false + 3) + "test" && 7;
// 5+1=6 ; 6&&"foo" => "foo" ; => overall "foo"
// exp19 = "foo" ; a = 5

// exp20
a = 5;
let exp20 = 2 * 3 + "hello" && (false + ++a) * "result" || "end" + 5 || 0;
// 2*3=6 ; 6+"hello" => "6hello" ; false+ ++a => ++a=6 ; false->0 ; 0+6=6 ; 6*"result" => NaN ; "6hello"&&NaN => NaN ; NaN||"end"+5 => "end5"
// exp20 = "end5" ; a = 6

// exp21
a = 5;
let exp21 = 5 * (true + ++a) && ("test" + false) || 7 * (true + 2) + "value";
// ++a=6 ; true->1 ; 1+6=7 ; 5*7=35 ; "test"+false => "testfalse" (truthy) ; 35&&"testfalse" => "testfalse" ; => overall "testfalse"
// exp21 = "testfalse" ; a = 6

// exp22
a = 5;
let exp22 = "foo" + 4 && (++a + 1) * "start" || 5 + 6 * (false + true) && "test";
// "foo4" is truthy && evaluate RHS: ++a=6 ; 6+1=7 ; 7*"start" => NaN ; "foo4"&&NaN => NaN ; LHS NaN || RHS: 5+6*(0+1)=5+6=11 ; 11&&"test" => "test" ; NaN||"test" => "test"
// exp22 = "test" ; a = 6

// exp23
a = 5;
let exp23 = (false && 2) || (a++ + 1) * "end" && "start" || 4 * 5 && "result";
// false&&2 => false ; a++=5(a=6) ; 5+1=6 ; 6*"end" => NaN ; NaN&&"start" => NaN ; false||NaN => NaN ; 4*5=20 ; 20&&"result" => "result" ; NaN||"result" => "result"
// exp23 = "result" ; a = 6

// exp24
a = 5;
let exp24 = 3 + 2 * "test" || (false + a--) * "hello" && "world" + 1 || 2;
// 2*"test"=>NaN ; 3+NaN => NaN ; false + a-- => 0 +5 =5 (a=4) ; 5*"hello" => NaN ; "world"+1 => "world1" ; NaN&&"world1" => NaN ; NaN||2 =>2
// exp24 = 2 ; a = 4

// exp25
a = 5;
let exp25 = (3 + 4) * (false || a--) && 5 || "start" + 1 + "test" && 0;
// (3+4)=7 ; false||a-- => a--=5 (a=4) =>5 ; 7*5=35 ; 35&&5 =>5 ; 5||... =>5
// exp25 = 5 ; a = 4

// exp26
a = 5;
let exp26 = "hello" && 3 * 2 + (a++ + 1) || (false + true) * "result" + "end";
// "hello" truthy => evaluate RHS: 3*2=6 ; a++=5 (a=6) ; 5+1=6 ; 6+6=12 ; So "hello"&&12 =>12 ; left 12 || ... =>12
// exp26 = 12 ; a = 6

// exp27
a = 5;
let exp27 = 3 * "test" + (true + 2) && (false || "value") || "start" + a++;
// 3*"test"=>NaN ; true+2=3 ; NaN+3=>NaN ; NaN&& (false||"value"=>"value") => NaN ; NaN|| ("start"+a++) => a++=5(a=6) => "start5"
// exp27 = "start5" ; a = 6

// exp28
a = 5;
let exp28 = (false + 1) * "hello" || 3 + (a-- && 5) * "result" || "world";
// false+1=1 ; 1*"hello" => NaN ; a--=5(a=4) ; a--&&5 => 5 ; 5*"result" => NaN ; 3+NaN => NaN ; NaN||"world" => "world"
// exp28 = "world" ; a = 4

// exp29
a = 5;
let exp29 = "start" + 2 * (true || 1) && (false || "value") * 5 + "result";
// true||1 => true ; 2*true => 2 (true->1) ; "start"+2 => "start2" ; (false||"value")=>"value" ; "value"*5 => NaN ; NaN+"result" => "NaNresult" ; "start2" && "NaNresult" => "NaNresult"
// exp29 = "NaNresult" ; a = 5

// exp30
a = 5;
let exp30 = (true + 3) * "test" || 1 * 5 && (false + "value") + "end" || a--;
// true+3=4 ; 4*"test" => NaN ; 1*5=5 ; false+"value" => "falsevalue" ; "falsevalue"+"end" => "falsevalueend" ; 5&&"falsevalueend" => "falsevalueend" ; NaN||"falsevalueend" => "falsevalueend"
// exp30 = "falsevalueend" ; a = 5 (a-- not reached)

// exp31
a = 5;
let exp31 = 3 + "end" || 2 * "test" && (++a + true) || "start" + 1;
// 3+"end" => "3end" => truthy => overall "3end"
// exp31 = "3end" ; a = 5

// exp32
a = 5;
let exp32 = (0 + 3) * (true + false) || 5 * "hello" + 2 && (false + "test");
// (0+3)=3 ; true+false =>1+0=1 ; 3*1=3 => truthy => overall 3
// exp32 = 3 ; a = 5

// exp33
a = 5;
let exp33 = 2 + 3 && ("end" + a++) || (false + "test") * 4 && 5;
// 2+3=5 => 5 && ("end"+a++) => a++=5(a=6) => "end5" => "end5" truthy => overall "end5"
// exp33 = "end5" ; a = 6

// exp34
a = 5;
let exp34 = "hello" + 4 * (false + a--) || 3 && "start" + 1 || (true + "test");
// false+a-- => 0+5=5 (a=4) ; 4*5=20 ; "hello"+20 => "hello20" => truthy => exp34 = "hello20"
// exp34 = "hello20" ; a = 4

// exp35
a = 5;
let exp35 = "start" && (a-- || "test") * 4 + 5 && (false + "end") || 2;
// "start" truthy ; a--=5(a=4) ; 5||"test"=>5 ; 5*4+5=25 ; (false+"end")=>"falseend" truthy ; 25&&"falseend" => "falseend" ; overall "falseend" ||2 => "falseend"
// exp35 = "falseend" ; a = 4

// exp36
a = 5;
let exp36 = 1 + "value" && (++a + 2) || (3 + "result") * true && 4;
// 1+"value" => "1value" truthy ; ++a=6 ; 6+2=8 ; "1value"&&8 =>8 ; exp36=8
// exp36 = 8 ; a = 6

// exp37
a = 5;
let exp37 = "hello" && 2 + "test" || (++a + 3) && (true + "value") + 1;
// "hello"&& (2+"test" => "2test") => "2test" => truthy => exp37 = "2test"
// exp37 = "2test" ; a = 5

// exp38
a = 5;
let exp38 = 5 * (a-- || "test") && 6 * "result" || 2 + "end";
// a--=5(a=4) ; 5||...=>5 ; 5*5=25 ; 6*"result"=>NaN ; 25&&NaN => NaN ; NaN||"2end" => "2end"
// exp38 = "2end" ; a = 4

// exp39
a = 5;
let exp39 = "start" && (false + 1) * 2 || 3 + 4 * "hello" + 5 && 0;
// (false+1)=1 ; 1*2=2 ; "start"&&2 =>2 ; exp39=2
// exp39 = 2 ; a = 5

// exp40
a = 5;
let exp40 = (false || "test") * 5 || 6 + (a-- && "result") * 4;
// (false||"test")=>"test" ; "test"*5 => NaN ; a--=5(a=4) ; a--&&"result" => "result" ; "result"*4 => NaN ; 6+NaN => NaN ; NaN||NaN => NaN
// exp40 = NaN ; a = 4

// exp41
a = 5;
let exp41 = "start" && (3 + 2) * "test" + 5 || 4 * (false + 1) && "hello";
// (3+2)=5 ; 5*"test" => NaN ; NaN+5 => NaN ; "start"&&NaN => NaN ; RHS 4*(0+1)=4 ; 4&&"hello"=>"hello" ; NaN||"hello" => "hello"
// exp41 = "hello" ; a = 5

// exp42
a = 5;
let exp42 = 1 + 2 * "end" || (false + 3) && "result" * 4 + a--;
// 2*"end"=>NaN ; 1+NaN=>NaN ; RHS (false+3)=3 ; "result"*4=>NaN ; NaN + a-- => NaN ; 3&&NaN => NaN ; NaN||NaN => NaN ; a-- executed? a-- used in RHS: a-- occurs -> a becomes 4
// exp42 = NaN ; a = 4

// exp43
a = 5;
let exp43 = (false && a--) || 4 * (3 + 2) && "start" + 5;
// false&&a-- => false ; 4*(3+2)=20 ; 20&&("start"+5 => "start5") => "start5" ; false||"start5" => "start5"
// exp43 = "start5" ; a = 5

// exp44
a = 5;
let exp44 = 3 + 2 * (true + 5) && "value" + 1 || (++a + 2) + "test";
// true+5=6 ; 2*6=12 ; 3+12=15 ; 15&& ("value"+1 => "value1") => "value1" ; => overall "value1"
// exp44 = "value1" ; a = 5

// exp45
a = 5;
let exp45 = (false || 1) + "test" && 5 + (3 * a--) || "end" + 2;
// (false||1)=1 ; 1+"test" => "1test" truthy ; 3*a-- => 3*5=15 (a=4) ; 5+15=20 ; "1test"&&20 =>20 ; 20||"end2" =>20
// exp45 = 20 ; a = 4

// exp46
a = 5;
let exp46 = (2 * a-- + 4) && "test" || 3 + "hello" && (false + 1) * 5;
// 2*a--+4 =>2*5+4=14 (a=4) ; 14&&"test" => "test" ; => overall "test"
// exp46 = "test" ; a = 4

// exp47
a = 5;
let exp47 = 0 + "result" && (3 + 1) * 2 || (false + a--) * "end";
// 0+"result" => "0result" truthy ; (3+1)*2=8 ; "0result"&&8 =>8 ; => overall 8
// exp47 = 8 ; a = 5

// exp48
a = 5;
let exp48 = (false || 1) * "test" && 4 || (true + 2) * "hello" + a--;
// (false||1)=1 ; 1*"test" => NaN ; NaN&&4 => NaN ; RHS (true+2)=3 ; 3*"hello" => NaN ; NaN + a-- => NaN (a=4)
// NaN||NaN => NaN
// exp48 = NaN ; a = 4

// exp49
a = 5;
let exp49 = (2 * 3) + "result" && 4 * (a-- + 1) || "start" + 2 + "end";
// 2*3=6 ; 6+"result" => "6result" truthy ; a--+1 => 5+1=6 (a=4) ; 4*6=24 ; "6result"&&24 =>24 ; => overall 24
// exp49 = 24 ; a = 4

// exp50
a = 5;
let exp50 = 32 && true - ++a && " " || "true";
// ++a=6 ; true-6 => 1-6 = -5 ; 32 && -5 => -5 ; -5 && " " => " " ; " " is truthy (non-empty string) ; " " || "true" => " "
// exp50 = " " ; a = 6

// exp51
a = 5;
let exp51 = (5 + 2) * (a-- + 1) || "start" + (++a + "end") * 3;
// (5+2)=7 ; a--+1 =>5+1=6 (a=4) ; 7*6=42 ; 42 || ... =>42
// exp51 = 42 ; a = 4

// exp52
a = 5;
let exp52 = (++a && 3) * "test" || 4 + "start" * (a-- + "result");
// ++a=6 ; ++a&&3 => 3 ; 3*"test" => NaN ; RHS 4 + "start"*(a--+"result") => a--=5(a=4) ; a--+"result" => "5result" ; "start"*"5result" => NaN ; 4+NaN => NaN ; NaN||NaN => NaN
// exp52 = NaN ; a = 4

// exp53
a = 5;
let exp53 = 3 + "value" * (++a + 1) || (a-- && "start") + "end";
// ++a=6 ; "value"*(6+1=7) => "value"*7 => NaN ; 3+NaN => NaN ; RHS a--&&"start" => a--=5(a=4) => "start" ; "start"+"end" => "startend" ; NaN||"startend" => "startend"
// exp53 = "startend" ; a = 4

// exp54
a = 5;
let exp54 = (a-- + 2) * "result" || (false && 5) * "test" + 4;
// a--+2 =>5+2=7 (a=4) ; 7*"result" => NaN ; (false&&5)=>false => false*"test" => 0? false*"test" -> 0? In JS false * "test" => 0*NaN => NaN ; but (false&&5) is false -> false*"test" => 0 ; 0 + 4 = 4 ; NaN || 4 => 4
// exp54 = 4 ; a = 4

// exp55
a = 5;
let exp55 = "start" + 5 * (a-- + "test") || (false + 2) * "value";
// a--+"test" => 5+"test" => "5test" ; 5*"5test" => NaN ; "start"+NaN => "startNaN" truthy => overall "startNaN"
// exp55 = "startNaN" ; a = 4

// exp56
a = 5;
let exp56 = 4 * (a-- + 1) + "test" || (++a + 3) * "start" + 5;
// a--+1 =>5+1=6 (a=4) ; 4*6=24 ; 24+"test" => "24test" truthy => exp56 = "24test"
// exp56 = "24test" ; a = 4

// exp57
a = 5;
let exp57 = (3 * "test" + 1) || (++a && a--) * "result" || "value";
// 3*"test"=>NaN ; NaN+1=>NaN (falsy) ; ++a=6 ; ++a&&a-- => a-- returns 6 then a becomes 5 ; 6 * "result" => NaN ; NaN||"value" => "value"
// exp57 = "value" ; a = 5

// exp58
a = 5;
let exp58 = (a-- + "start") * "result" || (false + 2) + "end" + 3;
// a--+"start" => "5start" (a=4) ; "5start"*"result" => NaN ; (false+2)=2 ; 2+"end" => "2end" ; +3 => "2end3" (string concat) ; NaN||"2end3" => "2end3"
// exp58 = "2end3" ; a = 4

// exp59
a = 5;
let exp59 = 5 * (a-- + 3) * "test" || (false && "start") + 2;
// a--+3 =>5+3=8 (a=4) ; 5*8=40 ; 40*"test" => NaN ; RHS (false&&"start") => false ; false +2 => 2 ; NaN||2 =>2
// exp59 = 2 ; a = 4

// exp60
a = 5;
let exp60 = (a-- + "value") * "test" + 4 || (false + 2) * "end";
// a--+"value" => "5value" (a=4) ; "5value"*"test" => NaN ; NaN+4 => NaN ; RHS (false+2)=2 ; 2*"end" => NaN ; NaN||NaN => NaN
// exp60 = NaN ; a = 4

// exp61
a = 5;
let exp61 = 3 + (++a + "result") || (a-- + 2) * "test" + 5;
// ++a=6 ; 6+"result" => "6result" ; 3+"6result" => "36result" truthy => exp61 = "36result"
// exp61 = "36result" ; a = 6

// exp62
a = 5;
let exp62 = "start" + (a-- + "test") * 3 || (false && 4) * "end" + 5;
// a--+"test" => "5test" (a=4) ; "5test"*3 => NaN ; "start"+NaN => "startNaN" truthy => exp62 = "startNaN"
// exp62 = "startNaN" ; a = 4

// exp63
a = 5;
let exp63 = (++a + 2) * "test" || "value" + (a-- + 3) * "result";
// ++a=6 ; 6+2=8 ; 8*"test" => NaN ; RHS a--+3 =>5+3=8 (a=4) ; "value"+ (8*"result"=>NaN) => "valueNaN" ; NaN||"valueNaN" => "valueNaN"
// exp63 = "valueNaN" ; a = 4

// exp64
a = 5;
let exp64 = 5 * "end" + (a-- + 1) * "test" || "start" + (false && "result");
// 5*"end"=>NaN ; a--+1 =>5+1=6 (a=4) ; 6*"test"=>NaN ; NaN+NaN => NaN ; RHS "start" + (false&&"result"=>false) => "startfalse" ; NaN||"startfalse" => "startfalse"
// exp64 = "startfalse" ; a = 4

// exp65
a = 5;
let exp65 = "value" + 3 * (a-- + "test") || (false + 1) * "end";
// a--+"test" => "5test" (a=4) ; 3*"5test" => NaN ; "value"+NaN => "valueNaN" truthy ; exp65 = "valueNaN"
// exp65 = "valueNaN" ; a = 4

// exp66
a = 5;
let exp66 = (++a + "test") * 2 || (a-- + 1) * "start" + "result";
// ++a=6 ; "6test"*2 => NaN ; RHS a--+1 =>5+1=6 (a=4) ; 6*"start" => NaN ; NaN+"result" => "NaNresult" ; NaN||"NaNresult" => "NaNresult"
// exp66 = "NaNresult" ; a = 4

// exp67
a = 5;
let exp67 = "start" + (a-- + 3) * "end" || (++a + "test") * 5;
// a--+3 =>5+3=8 (a=4) ; 8*"end" => NaN ; "start"+NaN => "startNaN" truthy => exp67 = "startNaN"
// exp67 = "startNaN" ; a = 4

// exp68
a = 5;
let exp68 = 2 * (a-- + 1) + "result" || (false && "start") * 3;
// a--+1 =>5+1=6 (a=4) ; 2*6=12 ; 12+"result" => "12result" truthy ; exp68 = "12result"
// exp68 = "12result" ; a = 4

// exp69
a = 5;
let exp69 = 4 + (a-- + "test") * 5 || (false + 2) * "start";
// a--+"test" => "5test" (a=4) ; "5test"*5 => NaN ; 4+NaN => NaN ; RHS (false+2)=2 ; 2*"start" => NaN ; NaN||NaN => NaN
// exp69 = NaN ; a = 4

// exp70
a = 5;
let exp70 = (a-- + 2) * "result" || (false && "end") + 3;
// a--+2 =>5+2=7 (a=4) ; 7*"result" => NaN ; RHS (false&&"end")=>false ; false+3 => 3 ; NaN||3 =>3
// exp70 = 3 ; a = 4

// exp71
a = 5;
let exp71 = "test" + 2 * (a-- + 3) || (false && "start") + 4;
// a--+3 =>5+3=8 (a=4) ; 2*8=16 ; "test"+16 => "test16" truthy ; exp71 = "test16"
// exp71 = "test16" ; a = 4

// exp72
a = 5;
let exp72 = 3 * (a-- + "value") || (false + 2) * "test";
// a--+"value" => "5value" (a=4) ; 3*"5value" => NaN ; RHS (false+2)=2 ; 2*"test" => NaN ; NaN||NaN => NaN
// exp72 = NaN ; a = 4

// exp73
a = 5;
let exp73 = (a-- + "test") * 4 || (false + 1) * "result" + "start";
// a--+"test" => "5test" (a=4) ; "5test"*4 => NaN ; RHS (false+1)=1 ; 1*"result" => NaN ; NaN+"start" => "NaNstart" ; NaN||"NaNstart" => "NaNstart"
// exp73 = "NaNstart" ; a = 4

// exp74
a = 5;
let exp74 = (++a + 5) * "end" || (a-- + 2) * "result" + "start";
// ++a=6 ; 6+5=11 ; 11*"end" => NaN ; RHS a--+2 =>6+2=8 (but careful: a was 6 after ++a, a-- uses 6 then becomes 5) so a--+2=6+2=8 (a=5) ; 8*"result" => NaN ; NaN+"start" => "NaNstart" ; NaN||"NaNstart" => "NaNstart"
// exp74 = "NaNstart" ; a = 5

// exp75
a = 5;
let exp75 = (3 * "test") + (a-- + "start") || (false + 1) * "result";
// 3*"test" => NaN ; a--+"start" => "5start" (a=4) ; NaN+"5start" => "NaN5start" (string) which is truthy => overall "NaN5start"
// exp75 = "NaN5start" ; a = 4

