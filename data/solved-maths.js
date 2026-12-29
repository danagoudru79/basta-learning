// Worked examples written for Basta. Nothing here is copied from a textbook.
// "# concept" or "# concept 9-12" (class levels) starts a group; "/word" matches topics by address.
// Each line:  question | step ; step | answer | sum that the tests recalculate (optional)
export const SOLVED_MATHS = `
# counting
Riya has 7 marbles in one row. She puts 1 more at the end. How many marbles are there now? | Start at 7. ; One more than 7 is the next number when we count: 7, 8. | 8 marbles | 7+1===8
What number comes between 14 and 16? | Count slowly: 14, 15, 16. ; The number in the middle is 15. | 15 | (14+16)/2===15
Count in twos to find how many shoes 4 children wear. | Each child wears 2 shoes. ; Count in twos, once for each child: 2, 4, 6, 8. | 8 shoes | 4*2===8

# shapes -2-3
Which shape has 3 sides and 3 corners? | A circle has no corners. ; A square has 4 corners. ; A triangle has 3 sides and 3 corners. | A triangle
A dice is the same shape as which solid: a ball, a box with equal sides, or a cone? | A dice has 6 flat faces. ; All its faces are equal squares. ; A solid like this is a cube. | A box with equal sides, called a cube
# shapes 4-8
How many faces, edges and corners does a brick (cuboid) have? | Faces: top, bottom, front, back, left, right. That is 6. ; Edges: 4 around the top, 4 around the bottom and 4 standing up. That is 12. ; Corners: 4 at the top and 4 at the bottom. That is 8. | 6 faces, 12 edges, 8 corners | 8-12+6===2
A square and a rectangle both have 4 right angles. What makes a square special? | In a rectangle, opposite sides are equal. ; In a square, all 4 sides are equal. | All four sides of a square are the same length

# placevalue -2-3
What does the 4 stand for in 47? | 47 is made of 4 tens and 7 ones. ; 4 tens are 40. | 4 tens, or 40 | 4*10+7===47
Write the number that has 2 hundreds, 0 tens and 5 ones. | 2 hundreds = 200. ; 0 tens = 0. ; 5 ones = 5. ; 200 + 0 + 5 = 205. | 205 | 200+0+5===205
# placevalue 4-8
Write 3,45,672 in expanded form. | The digit 3 is in the lakhs place: 3,00,000. ; 4 is in the ten thousands place: 40,000. ; 5 is in the thousands place: 5,000. ; Then 6 hundreds, 7 tens and 2 ones. | 3,00,000 + 40,000 + 5,000 + 600 + 70 + 2 | 300000+40000+5000+600+70+2===345672
Round 7,846 to the nearest hundred. | Look at the tens digit, which is 4. ; 4 is less than 5, so the hundreds digit stays the same. ; Change the tens and ones to 0. | 7,800 | Math.round(7846/100)*100===7800

# addition
Add 8 and 5 by making a ten. | 8 needs 2 more to make 10. ; Take 2 from the 5. That leaves 3. ; 10 + 3 = 13. | 13 | 8+5===13
There are 6 red kites and 9 blue kites. How many kites altogether? | "Altogether" tells us to add. ; 9 + 6: count on 6 from 9: 10, 11, 12, 13, 14, 15. | 15 kites | 6+9===15
# subtraction
Meena had 12 laddoos and gave away 4. How many are left? | "Left" tells us to take away. ; Count back 4 from 12: 11, 10, 9, 8. | 8 laddoos | 12-4===8
Find 15 − 7 by going back to 10 first. | 15 − 5 = 10. ; We still have to take away 2, because 7 = 5 + 2. ; 10 − 2 = 8. | 8 | 15-7===8
# addsub
Add 356 and 278. | Ones: 6 + 8 = 14. Write 4, carry 1. ; Tens: 5 + 7 + 1 = 13. Write 3, carry 1. ; Hundreds: 3 + 2 + 1 = 6. | 634 | 356+278===634
A library had 503 books and lent out 167. How many are left? | Ones: 3 is smaller than 7, and there are 0 tens, so change 1 hundred into 9 tens and 10 ones. ; Ones: 13 − 7 = 6. ; Tens: 9 − 6 = 3. ; Hundreds: 4 − 1 = 3. ; Check: 336 + 167 = 503. | 336 books | 503-167===336

# multiplication
5 boxes hold 6 crayons each. How many crayons are there? | Equal groups mean we can multiply. ; 5 × 6 = 6 + 6 + 6 + 6 + 6 = 30. | 30 crayons | 5*6===30
Find 34 × 12. | Split 12 into 10 + 2. ; 34 × 10 = 340. ; 34 × 2 = 68. ; 340 + 68 = 408. | 408 | 34*12===408
# division
Share 20 sweets equally among 4 friends. | We need the number that gives 20 when multiplied by 4. ; 4 × 5 = 20. | 5 sweets each | 20/4===5
Divide 137 by 5. | 13 tens ÷ 5 = 2 tens, and 3 tens are left over. ; 3 tens and 7 ones make 37. ; 37 ÷ 5 = 7, and 2 are left over. ; Check: 5 × 27 + 2 = 137. | Quotient 27, remainder 2 | Math.floor(137/5)===27&&137%5===2

# fractions
A roti is cut into 4 equal parts and Aman eats 1. What fraction is left? | Each part is 1/4 of the roti. ; 4 − 1 = 3 parts are left. | 3/4 | 1-1/4===3/4
Find 2/3 of 18. | First find 1/3: 18 ÷ 3 = 6. ; Then 2/3 is twice as much: 2 × 6 = 12. | 12 | 18/3*2===12
# equivfractions
Are 2/3 and 8/12 equal? | Multiply the top and bottom of 2/3 by 4. ; 2 × 4 = 8 and 3 × 4 = 12. ; So 2/3 = 8/12. | Yes | 2*12===3*8
Which is bigger, 3/4 or 5/7? | Use 28 as the common denominator. ; 3/4 = 21/28. ; 5/7 = 20/28. ; 21/28 is bigger than 20/28. | 3/4 | 3/4>5/7&&3*7===21&&5*4===20
# fractionops
Find 2/3 + 1/4. | The LCM of 3 and 4 is 12. ; 2/3 = 8/12 and 1/4 = 3/12. ; 8/12 + 3/12 = 11/12. | 11/12 | near(2/3+1/4,11/12)
Find 3/5 ÷ 9/10. | To divide, multiply by the reciprocal: 3/5 × 10/9. ; = 30/45. ; Divide top and bottom by 15. | 2/3 | near((3/5)/(9/10),2/3)
# decimals
Add 4.75 and 2.6. | Line up the decimal points and write 2.6 as 2.60. ; 4.75 + 2.60 = 7.35. | 7.35 | near(4.75+2.6,7.35)
A pen costs ₹12.50. Find the cost of 6 pens. | 12.50 × 6 = 12 × 6 + 0.50 × 6. ; = 72 + 3 = 75. | ₹75 | 12.5*6===75

# measure
A ribbon is 2 m 35 cm long. Write its length in centimetres. | 1 m = 100 cm, so 2 m = 200 cm. ; 200 + 35 = 235. | 235 cm | 2*100+35===235
How many 250 g packets can be filled from 2 kg of dal? | 2 kg = 2000 g. ; 2000 ÷ 250 = 8. | 8 packets | 2000/250===8
# measurecurve
One end of a pencil is at 1.5 cm on a scale and the other end is at 9.2 cm. How long is the pencil? | The pencil does not start at 0, so subtract the two readings. ; 9.2 − 1.5 = 7.7. | 7.7 cm | near(9.2-1.5,7.7)
How can you measure a curved line with a thread? | Lay the thread along the curve, starting at one end. ; Mark the thread where the curve ends. ; Straighten the thread and measure up to the mark with a scale. | The straightened length of thread is the length of the curve
# time
A film starts at 4:15 pm and lasts 2 hours 30 minutes. When does it end? | 4:15 + 2 hours = 6:15. ; 6:15 + 30 minutes = 6:45. | 6:45 pm | 4*60+15+150===6*60+45
The minute hand points at 6 and the hour hand is halfway between 3 and 4. What time is it? | The minute hand at 6 means 30 minutes past. ; The hour hand has passed 3 but has not reached 4. | 3:30, or half past 3
# data 1-8
In a pictograph, one ball picture stands for 4 goals. A team has 3 and a half pictures. How many goals did it score? | 3 pictures = 3 × 4 = 12 goals. ; Half a picture = 2 goals. ; 12 + 2 = 14. | 14 goals | 3.5*4===14
The rainfall on 4 days was 10, 20, 15 and 35 mm. On a bar graph where 1 unit = 5 mm, how tall is the tallest bar? | The largest value is 35 mm. ; 35 ÷ 5 = 7. | 7 units | 35/5===7
# data 9-12
Marks of 8 students: 12, 25, 18, 31, 27, 14, 22, 36. Make classes 10–20, 20–30 and 30–40. | 10–20 holds 12, 18, 14: frequency 3. ; 20–30 holds 25, 27, 22: frequency 3. ; 30–40 holds 31, 36: frequency 2. ; Check: 3 + 3 + 2 = 8. | Frequencies 3, 3 and 2 | [12,25,18,31,27,14,22,36].filter(v=>v<20).length===3&&[12,25,18,31,27,14,22,36].filter(v=>v>=30).length===2
Which diagram suits the share of each item in a family budget, and what angle shows 25%? | A pie chart shows parts of a whole. ; The full circle is 360°. ; 25% of 360° = 90°. | A pie chart, with an angle of 90° | .25*360===90

# factors
Find the HCF and LCM of 12 and 18. | 12 = 2 × 2 × 3 and 18 = 2 × 3 × 3. ; HCF: take the shared factors, 2 × 3 = 6. ; LCM: take the highest power of each, 2² × 3² = 36. ; Check: 6 × 36 = 216 = 12 × 18. | HCF 6, LCM 36 | gcd(12,18)===6&&12*18/gcd(12,18)===36
Two bells ring every 8 and 12 minutes. They ring together now. After how many minutes will they next ring together? | We need the smallest number that both 8 and 12 divide: the LCM. ; Multiples of 12: 12, 24. ; 24 is also a multiple of 8. | 24 minutes | 24%8===0&&24%12===0&&12%8!==0
# factors2
Is 4,578 divisible by 3? By 9? | Digit sum = 4 + 5 + 7 + 8 = 24. ; 24 is divisible by 3, so the number is too. ; 24 is not divisible by 9, so the number is not. | Divisible by 3, not by 9 | 4578%3===0&&4578%9!==0
Find the digit x if 53x4 is divisible by 4. | A number is divisible by 4 when its last two digits are. ; Test x4: 04, 24, 44, 64 and 84 are divisible by 4. ; 14, 34, 54, 74 and 94 are not. | x = 0, 2, 4, 6 or 8 | [0,1,2,3,4,5,6,7,8,9].every(x=>(((x*10+4)%4===0)===(x%2===0)))
# integers
The temperature is −3 °C at night and rises by 8 °C. What is it now? | Start at −3 on the number line and move 8 steps right. ; −3 + 8 = 5. | 5 °C | -3+8===5
Find (−6) × 4 − (−10). | (−6) × 4 = −24, because the signs differ. ; Subtracting −10 is the same as adding 10. ; −24 + 10 = −14. | −14 | -6*4-(-10)===-14

# ratio
Divide ₹600 in the ratio 2 : 3. | Total parts = 2 + 3 = 5. ; One part = 600 ÷ 5 = 120. ; Shares: 2 × 120 = 240 and 3 × 120 = 360. | ₹240 and ₹360 | 240+360===600&&240/360===2/3
6 workers build a wall in 10 days. How long would 15 workers take at the same rate? | More workers need fewer days, so this is inverse proportion. ; Total work = 6 × 10 = 60 worker-days. ; 60 ÷ 15 = 4. | 4 days | 6*10/15===4
# percentage
Sana scored 42 out of 60. What percentage is that? | 42/60 × 100 = 0.7 × 100 = 70. | 70% | near(42/60*100,70)
A shopkeeper buys a bag for ₹400 and sells it for ₹460. Find the profit per cent. | Profit = 460 − 400 = ₹60. ; Profit per cent is worked out on the cost price: 60/400 × 100 = 15. | 15% | 60/400*100===15
# perimeter
A rectangular garden is 12 m long and 7 m wide. How much fence goes around it? | Perimeter = 2 × (length + width). ; = 2 × (12 + 7) = 2 × 19 = 38. | 38 m | 2*(12+7)===38
A square has a perimeter of 36 cm. Find its side. | A square has 4 equal sides. ; 36 ÷ 4 = 9. | 9 cm | 36/4===9
# area 1-7
Find the area of a rectangle 9 cm long and 5 cm wide. | Area = length × width. ; 9 × 5 = 45. | 45 cm² | 9*5===45
A floor is 4 m by 3 m. How many square tiles of side 50 cm cover it? | 50 cm = 0.5 m, so one tile covers 0.5 × 0.5 = 0.25 m². ; Floor area = 4 × 3 = 12 m². ; 12 ÷ 0.25 = 48. | 48 tiles | 12/.25===48
# area 8-10
Find the area of a triangle with sides 13 cm, 14 cm and 15 cm. | Use Heron's formula. s = (13 + 14 + 15)/2 = 21. ; Area = √(21 × 8 × 7 × 6). ; = √7056 = 84. | 84 cm² | Math.sqrt(21*8*7*6)===84
A trapezium has parallel sides 10 cm and 16 cm, and height 7 cm. Find its area. | Area = ½ × (sum of parallel sides) × height. ; = ½ × 26 × 7 = 91. | 91 cm² | .5*26*7===91
# angles
What kind of angle is 125°? | A right angle is 90° and a straight angle is 180°. ; 125° lies between them. | An obtuse angle | 125>90&&125<180
What angle do the hands of a clock make at 3 o'clock? | The full circle of 360° is split into 12 hours, so 1 hour = 30°. ; From 12 to 3 is 3 hours: 3 × 30° = 90°. | 90°, a right angle | 360/12*3===90
# anglepairs
Two lines cross and one angle is 65°. Find the other three. | The vertically opposite angle is equal: 65°. ; The angles next to it make a straight line: 180° − 65° = 115°. ; The last angle is opposite this one: 115°. | 65°, 115° and 115° | 65*2+115*2===360
A line crosses two parallel lines. Two co-interior angles are (2x + 10)° and (3x − 5)°. Find x. | Co-interior angles add up to 180°. ; 2x + 10 + 3x − 5 = 180. ; 5x = 175. ; x = 35. | x = 35 | 2*35+10+3*35-5===180
# triangles
Two angles of a triangle are 48° and 67°. Find the third. | The angles of a triangle add up to 180°. ; 180 − 48 − 67 = 65. | 65° | 180-48-67===65
Can sides of 3 cm, 4 cm and 8 cm make a triangle? | Any two sides together must be longer than the third. ; 3 + 4 = 7, which is less than 8. | No | 3+4<8
# quadrilaterals
Three angles of a quadrilateral are 80°, 95° and 110°. Find the fourth. | The angles of a quadrilateral add up to 360°. ; 360 − (80 + 95 + 110) = 360 − 285 = 75. | 75° | 360-285===75
One angle of a parallelogram is 72°. Find the other angles. | Opposite angles are equal, so another angle is 72°. ; Neighbouring angles add up to 180°: 180 − 72 = 108. | 72°, 108° and 108° | 2*(72+108)===360
# symmetry
How many lines of symmetry does a rectangle that is not a square have? | Fold it left to right: the halves match. ; Fold it top to bottom: the halves match. ; Fold along a diagonal: the halves do not match. | 2
Which of these capital letters have a vertical line of symmetry: A, F, M, S? | Imagine a mirror down the middle of each letter. ; A and M look the same on both sides. ; F and S do not. | A and M
# volume
A tank is 2 m long, 1.5 m wide and 1 m deep. How many litres can it hold? | Volume = 2 × 1.5 × 1 = 3 m³. ; 1 m³ = 1000 litres. ; 3 × 1000 = 3000. | 3000 litres | 2*1.5*1*1000===3000
# volume 8-10
Find the volume of a cylinder with radius 7 cm and height 10 cm. Use π = 22/7. | Volume = πr²h. ; = 22/7 × 49 × 10. ; = 22 × 7 × 10 = 1540. | 1540 cm³ | near(22/7*49*10,1540)
# surfacearea
Find the total surface area of a cylinder with radius 7 cm and height 13 cm. Use π = 22/7. | Total surface area = 2πr(r + h). ; = 2 × 22/7 × 7 × (7 + 13). ; = 44 × 20 = 880. | 880 cm² | near(2*22/7*7*20,880)
A cone has radius 6 cm and height 8 cm. Find its curved surface area in terms of π. | Slant height l = √(6² + 8²) = √100 = 10 cm. ; Curved surface area = πrl = π × 6 × 10. | 60π cm² | Math.hypot(6,8)*6===60
# circlearea
Find the area and circumference of a circle of radius 14 cm. Use π = 22/7. | Area = πr² = 22/7 × 196 = 616 cm². ; Circumference = 2πr = 2 × 22/7 × 14 = 88 cm. | 616 cm² and 88 cm | near(22/7*196,616)&&near(2*22/7*14,88)
# circlearea 10-10
Find the area of a sector of angle 60° in a circle of radius 21 cm. Use π = 22/7. | Area of a sector = (θ/360) × πr². ; = 60/360 × 22/7 × 441. ; = 1/6 × 1386 = 231. | 231 cm² | near(1/6*22/7*441,231)
# exponents
Simplify 2⁵ × 2³ ÷ 2⁶. | Same base, so add and subtract the powers: 5 + 3 − 6 = 2. ; 2² = 4. | 4 | 2**5*2**3/2**6===4
Write 0.00045 in standard form. | Move the decimal point 4 places right to get 4.5. ; Moving right makes the power negative. | 4.5 × 10⁻⁴ | near(4.5e-4,.00045)
# squares
Find √1296 by prime factors. | 1296 = 2 × 2 × 2 × 2 × 3 × 3 × 3 × 3. ; Take one from each pair: 2 × 2 × 3 × 3 = 36. | 36 | 36**2===1296
What is the smallest number to multiply 72 by to get a perfect square? | 72 = 2 × 2 × 2 × 3 × 3. ; One 2 has no partner. ; Multiply by 2: 144 = 12². | 2 | 72*2===12**2
# cubes
Find the cube root of 1728. | 1728 = 2⁶ × 3³. ; Take one from each group of three: 2² × 3 = 12. ; Check: 12 × 12 × 12 = 1728. | 12 | 12**3===1728
Is 500 a perfect cube? | 500 = 2 × 2 × 5 × 5 × 5. ; The 2s do not form a group of three. | No | 7**3<500&&8**3>500
# algebra 6-7
Find the value of 3x + 5 when x = 4. | Put 4 in place of x: 3 × 4 + 5. ; = 12 + 5 = 17. | 17 | 3*4+5===17
Simplify 5a + 3b − 2a + b. | Group like terms: (5a − 2a) + (3b + b). ; = 3a + 4b. | 3a + 4b | 5*7+3*2-2*7+2===3*7+4*2
# algebra 8-9
Find 103² using an identity. | 103 = 100 + 3. ; (a + b)² = a² + 2ab + b². ; = 10000 + 600 + 9. | 10,609 | 103**2===10609
Factorise x² + 7x + 12. | Find two numbers that multiply to 12 and add to 7: 3 and 4. ; x² + 3x + 4x + 12 = x(x + 3) + 4(x + 3). | (x + 3)(x + 4) | 25+35+12===8*9
# lineareq
Solve 4x − 7 = 21. | Add 7 to both sides: 4x = 28. ; Divide both sides by 4: x = 7. ; Check: 4 × 7 − 7 = 21. | x = 7 | 4*7-7===21
The sum of three consecutive numbers is 72. Find them. | Let them be n, n + 1 and n + 2. ; 3n + 3 = 72. ; 3n = 69, so n = 23. | 23, 24 and 25 | 23+24+25===72
# lineareq2
Solve x + y = 11 and x − y = 3. | Add the equations: 2x = 14, so x = 7. ; Put x = 7 in the first: y = 11 − 7 = 4. ; Check: 7 − 4 = 3. | x = 7, y = 4 | 7+4===11&&7-4===3
2 pens and 3 notebooks cost ₹110. 4 pens and 1 notebook cost ₹70. Find each price. | Let a pen cost ₹p and a notebook ₹n: 2p + 3n = 110 and 4p + n = 70. ; From the second, n = 70 − 4p. ; Substitute: 2p + 210 − 12p = 110, so 10p = 100 and p = 10. ; n = 70 − 40 = 30. | Pen ₹10, notebook ₹30 | 2*10+3*30===110&&4*10+30===70
# polynomials
Find the zeros of x² − 5x + 6 and check their sum and product. | Factorise: (x − 2)(x − 3). ; The zeros are 2 and 3. ; Sum = 5 = −b/a. Product = 6 = c/a. | 2 and 3 | 4-10+6===0&&9-15+6===0
Find the remainder when x³ − 2x² + 4 is divided by x − 3. | By the remainder theorem, put x = 3. ; 27 − 18 + 4 = 13. | 13 | 27-18+4===13
# quadratic
Solve 2x² − 7x + 3 = 0. | Discriminant = b² − 4ac = 49 − 24 = 25. ; x = (7 ± 5)/4. ; x = 3 or x = 1/2. | x = 3 or 1/2 | 2*9-21+3===0&&2*.25-3.5+3===0
For what value of k does x² + kx + 9 = 0 have equal roots? | Equal roots need b² − 4ac = 0. ; k² − 36 = 0. ; k = 6 or −6. | k = 6 or −6 | 36-4*9===0
# ap
Find the 20th term of 5, 8, 11, … | First term a = 5, common difference d = 3. ; nth term = a + (n − 1)d. ; = 5 + 19 × 3 = 62. | 62 | 5+19*3===62
Find the sum of the first 15 terms of 4, 9, 14, … | a = 4, d = 5, n = 15. ; Sum = n/2 × [2a + (n − 1)d]. ; = 15/2 × (8 + 70) = 15 × 39 = 585. | 585 | 15/2*(8+70)===585
# gp
Find the 7th term of 3, 6, 12, … | a = 3 and r = 2. ; nth term = arⁿ⁻¹. ; = 3 × 2⁶ = 3 × 64 = 192. | 192 | 3*2**6===192
Find the sum of the first 5 terms of 2, 6, 18, … | a = 2, r = 3. ; Sum = a(rⁿ − 1)/(r − 1). ; = 2 × (243 − 1)/2 = 242. | 242 | 2+6+18+54+162===242
# coordinate
Find the distance between (1, 2) and (4, 6). | Distance = √[(4 − 1)² + (6 − 2)²]. ; = √(9 + 16) = √25. | 5 units | Math.hypot(3,4)===5
Find the point that divides the line from (2, 3) to (7, 13) in the ratio 2 : 3. | x = (2 × 7 + 3 × 2)/5 = 20/5 = 4. ; y = (2 × 13 + 3 × 3)/5 = 35/5 = 7. | (4, 7) | (2*7+3*2)/5===4&&(2*13+3*3)/5===7
# trig 9-10
If sin A = 3/5 and A is acute, find cos A and tan A. | cos²A = 1 − sin²A = 1 − 9/25 = 16/25. ; A is acute, so cos A = 4/5. ; tan A = sin A ÷ cos A = 3/4. | cos A = 4/5, tan A = 3/4 | near(Math.cos(Math.asin(.6)),.8)&&near(Math.tan(Math.asin(.6)),.75)
From a point 30 m from the foot of a tower, the angle of elevation of its top is 30°. Find the height. | tan 30° = height ÷ 30. ; height = 30 × 1/√3 = 10√3. ; √3 is about 1.732. | 10√3 m, about 17.3 m | near(30*Math.tan(Math.PI/6),10*Math.sqrt(3))
# trig 11-12
Find sin 75°. | sin 75° = sin(45° + 30°). ; = sin 45° cos 30° + cos 45° sin 30°. ; = (√3 + 1)/(2√2). | (√6 + √2)/4 | near(Math.sin(75*Math.PI/180),(Math.sqrt(6)+Math.sqrt(2))/4)
Find the general solution of cos x = 1/2. | cos π/3 = 1/2. ; cos x = cos α gives x = 2nπ ± α. | x = 2nπ ± π/3, where n is an integer | near(Math.cos(Math.PI/3),.5)&&near(Math.cos(2*Math.PI-Math.PI/3),.5)
# tangents
A tangent is drawn from a point 13 cm from the centre of a circle of radius 5 cm. Find its length. | The radius meets the tangent at 90°. ; So tangent² = 13² − 5² = 169 − 25 = 144. ; √144 = 12. | 12 cm | Math.sqrt(169-25)===12
Two tangents from P touch a circle with centre O at A and B. If angle APB = 50°, find angle AOB. | Angles OAP and OBP are both 90°. ; The four angles of OAPB add up to 360°. ; Angle AOB = 360 − 90 − 90 − 50 = 130. | 130° | 360-180-50===130
# similar
In triangle ABC, DE is parallel to BC, with D on AB and E on AC. AD = 3 cm, DB = 4.5 cm and AE = 4 cm. Find EC. | By the basic proportionality theorem, AD/DB = AE/EC. ; 3/4.5 = 4/EC. ; EC = 4 × 4.5 ÷ 3 = 6. | 6 cm | 4*4.5/3===6
A 1.5 m stick casts a 2 m shadow while a tree casts a 12 m shadow. How tall is the tree? | The sun's rays make equal angles, so the triangles are similar. ; Height/12 = 1.5/2. ; Height = 12 × 0.75 = 9. | 9 m | 12*1.5/2===9
# congruence
In triangles ABC and PQR, AB = PQ, BC = QR and angle B = angle Q. Are they congruent? | Two sides match. ; The equal angle lies between those two sides. ; This is the SAS rule. | Yes, by SAS
In an isosceles triangle with AB = AC, prove that angle B = angle C. | Draw AD, the bisector of angle A, meeting BC at D. ; AB = AC (given), angle BAD = angle CAD (bisector), and AD is common. ; So triangles ABD and ACD are congruent by SAS. ; Matching angles of congruent triangles are equal. | Angle B = angle C
# pythagoras
The two shorter sides of a right triangle are 9 cm and 12 cm. Find the hypotenuse. | Hypotenuse² = 9² + 12² = 81 + 144 = 225. ; √225 = 15. | 15 cm | Math.hypot(9,12)===15
A 10 m ladder leans on a wall with its foot 6 m from the wall. How high does it reach? | Height² = 10² − 6² = 64. ; √64 = 8. | 8 m | Math.sqrt(100-36)===8
# stats
Find the mean and median of 7, 3, 9, 5, 11. | Mean = (7 + 3 + 9 + 5 + 11)/5 = 35/5 = 7. ; In order: 3, 5, 7, 9, 11. ; The middle value is 7. | Mean 7, median 7 | (7+3+9+5+11)/5===7
# stats 10-11
Find the mean: classes 0–10, 10–20, 20–30 with frequencies 4, 10, 6. | Class marks are 5, 15 and 25. ; Sum of f × x = 20 + 150 + 150 = 320. ; Sum of f = 20. ; 320 ÷ 20 = 16. | 16 | (4*5+10*15+6*25)/20===16
# stats 11-11
Find the variance and standard deviation of 2, 4, 6, 8, 10. | Mean = 30/5 = 6. ; Squared differences: 16, 4, 0, 4, 16. Their sum is 40. ; Variance = 40/5 = 8. ; Standard deviation = √8, about 2.83. | Variance 8, standard deviation about 2.83 | [2,4,6,8,10].reduce((s,v)=>s+(v-6)**2,0)/5===8
# probability
A fair dice is thrown. What is the probability of a number greater than 4? | There are 6 equally likely results. ; The favourable ones are 5 and 6. ; 2/6 = 1/3. | 1/3 | near(2/6,1/3)
# probability 9-11
Two coins are tossed together. Find the probability of at least one head. | Results: HH, HT, TH, TT. ; At least one head: HH, HT, TH. | 3/4 | 1-1/4===3/4
# probability 11-11
A card is drawn from 52. Find the probability that it is a king or a heart. | P(king) = 4/52 and P(heart) = 13/52. ; The king of hearts is counted twice, so subtract 1/52. ; (4 + 13 − 1)/52 = 16/52 = 4/13. | 4/13 | near(16/52,4/13)
# realnum
Rationalise the denominator of 1/(√5 − 2). | Multiply top and bottom by √5 + 2. ; The bottom becomes 5 − 4 = 1. | √5 + 2 | near(1/(Math.sqrt(5)-2),Math.sqrt(5)+2)
Prove that √2 is irrational. | Suppose √2 = a/b, where a and b have no common factor. ; Then a² = 2b², so a² is even and a is even. Let a = 2c. ; Then 4c² = 2b², so b² = 2c² and b is even too. ; Then 2 divides both a and b, which contradicts the start. | √2 cannot be written as a fraction, so it is irrational

# interest
Find the simple interest on ₹5,000 at 8% a year for 3 years. | Interest = P × R × T ÷ 100. ; = 5000 × 8 × 3 ÷ 100 = 1200. | ₹1,200 | 5000*8*3/100===1200
At what rate will ₹2,000 earn ₹300 simple interest in 2 years? | R = 100 × I ÷ (P × T). ; = 30000 ÷ 4000 = 7.5. | 7.5% a year | 100*300/(2000*2)===7.5
# compound
Find the compound interest on ₹10,000 at 10% a year for 2 years, compounded yearly. | Amount = P(1 + R/100)ⁿ = 10000 × 1.1². ; = 10000 × 1.21 = 12100. ; Interest = 12100 − 10000 = 2100. | ₹2,100 | near(10000*1.1**2-10000,2100)
A machine worth ₹40,000 loses 5% of its value each year. Find its value after 2 years. | Value = 40000 × 0.95². ; = 40000 × 0.9025 = 36100. | ₹36,100 | near(40000*.95**2,36100)
# shares
A man buys 100 shares of face value ₹10 at ₹15 each. The dividend is 12%. Find his yearly income and return per cent. | Dividend is paid on the face value: 12% of ₹10 = ₹1.20 per share. ; Income = 100 × 1.20 = ₹120. ; Money invested = 100 × 15 = ₹1,500. ; Return = 120/1500 × 100 = 8. | ₹120 a year, a return of 8% | near(120/1500*100,8)&&near(100*.12*10,120)
# gst
A shopkeeper sells goods marked ₹2,000 to a customer in the same state. GST is 18%. Find CGST, SGST and the bill. | GST = 18% of 2000 = ₹360. ; Within a state it is split equally: CGST ₹180 and SGST ₹180. ; Bill = 2000 + 360. | CGST ₹180, SGST ₹180, bill ₹2,360 | near(.18*2000,360)&&2000+360===2360
A dealer buys goods for ₹5,000 and sells them for ₹6,000, plus GST at 18% each time. How much GST does the dealer pay the government? | Output tax = 18% of 6000 = ₹1,080. ; Input tax credit = 18% of 5000 = ₹900. ; Net tax = 1080 − 900. | ₹180 | near(.18*6000-.18*5000,180)
# logs
Find the value of log₂ 32. | Ask: 2 to what power is 32? ; 2⁵ = 32. | 5 | Math.log2(32)===5
Simplify log 5 + log 20, with base 10. | log a + log b = log(ab). ; = log 100. ; 10² = 100. | 2 | near(Math.log10(5)+Math.log10(20),2)
# sets
If A = {1, 2, 3, 4} and B = {3, 4, 5}, find A ∪ B and A ∩ B. | The union has everything in either set, once each: {1, 2, 3, 4, 5}. ; The intersection has what is in both: {3, 4}. | A ∪ B = {1, 2, 3, 4, 5}, A ∩ B = {3, 4}
In a class of 40, 25 play cricket, 20 play football and 10 play both. How many play neither? | n(C ∪ F) = 25 + 20 − 10 = 35. ; Neither = 40 − 35 = 5. | 5 students | 40-(25+20-10)===5
# functions
Find the domain and range of f(x) = √(9 − x²). | We need 9 − x² ≥ 0, so −3 ≤ x ≤ 3. ; The largest value is at x = 0: √9 = 3. The smallest is 0, at x = ±3. | Domain [−3, 3], range [0, 3] | Math.sqrt(9-0)===3&&Math.sqrt(9-9)===0
# functions 12-12
Show that f(x) = 3x + 2 is one-one and onto from R to R, and find its inverse. | One-one: 3a + 2 = 3b + 2 gives a = b. ; Onto: for any y, x = (y − 2)/3 is real and f(x) = y. ; So the inverse is found by solving y = 3x + 2 for x. | f⁻¹(y) = (y − 2)/3 | (3*7+2-2)/3===7
# complex
Write (2 + 3i)/(1 − i) in the form a + ib. | Multiply top and bottom by 1 + i. ; Top: 2 + 2i + 3i + 3i² = −1 + 5i. ; Bottom: 1 − i² = 2. | −1/2 + (5/2)i | -.5*1-2.5*-1===2&&2.5*1+-.5*-1===3
Find the modulus of 3 − 4i. | Modulus = √(3² + (−4)²). ; = √25. | 5 | Math.hypot(3,-4)===5
# inequalities 8-11
Solve 3x − 5 < 7, where x is a natural number. | Add 5: 3x < 12. ; Divide by 3: x < 4. | x = 1, 2 or 3 | 3*3-5<7&&!(3*4-5<7)
Solve −2x + 3 ≤ 11. | Subtract 3: −2x ≤ 8. ; Divide by −2 and turn the sign round: x ≥ −4. | x ≥ −4 | -2*-4+3<=11&&!(-2*-5+3<=11)
# inequalities 12-12
Maximise Z = 3x + 2y subject to x + y ≤ 4, x ≤ 3, x ≥ 0, y ≥ 0. | The corner points of the region are (0, 0), (3, 0), (3, 1) and (0, 4). ; Z is 0, 9, 11 and 8 at these points. ; The region is bounded, so the largest corner value is the maximum. | Maximum Z = 11, at (3, 1) | Math.max(0,9,3*3+2*1,2*4)===11
# permutations
How many 3-digit numbers with different digits can be made from 1, 2, 3, 4, 5? | 5 choices for the first digit, 4 for the second, 3 for the third. ; 5 × 4 × 3 = 60. | 60 | 5*4*3===60
In how many ways can a team of 3 boys and 2 girls be chosen from 5 boys and 4 girls? | Boys: ⁵C₃ = 10. ; Girls: ⁴C₂ = 6. ; Multiply: 10 × 6 = 60. | 60 ways | nCr(5,3)*nCr(4,2)===60
# binomial
Expand (x + 2)⁴. | The coefficients are 1, 4, 6, 4, 1. ; x⁴ + 4x³(2) + 6x²(4) + 4x(8) + 16. | x⁴ + 8x³ + 24x² + 32x + 16 | 5**4===81+8*27+24*9+32*3+16
Find the coefficient of x³ in (1 + 2x)⁵. | General term = ⁵Cᵣ (2x)ʳ. ; For r = 3: 10 × 8 = 80. | 80 | nCr(5,3)*8===80
# lines
Find the equation of the line through (2, 3) with slope 4. | y − 3 = 4(x − 2). ; y = 4x − 8 + 3. | y = 4x − 5 | 4*2-5===3
Find the distance of (3, −5) from the line 3x − 4y − 26 = 0. | Distance = modulus of (3 × 3 − 4 × (−5) − 26) ÷ √(3² + 4²). ; = modulus of (9 + 20 − 26) ÷ 5. | 3/5 unit | Math.abs(9+20-26)/5===.6
# conics
Find the focus and directrix of y² = 12x. | Compare with y² = 4ax: 4a = 12, so a = 3. ; Focus is (a, 0) and directrix is x = −a. | Focus (3, 0), directrix x = −3 | 12/4===3
Find the eccentricity of x²/25 + y²/9 = 1. | a² = 25 and b² = 9. ; c² = 25 − 9 = 16, so c = 4. ; e = c/a. | 4/5 | Math.sqrt(16)/5===.8
# threed 11-11
Find the distance between (1, 2, 3) and (3, 5, 9). | Differences: 2, 3 and 6. ; √(4 + 9 + 36) = √49. | 7 units | Math.hypot(2,3,6)===7
# threed 12-12
Find the angle between lines with direction ratios (1, 2, 2) and (2, 1, −2). | Dot product = 2 + 2 − 4 = 0. ; So cos θ = 0. | 90°: the lines are perpendicular | 2+2-4===0
# limits
Find the limit of (x² − 9)/(x − 3) as x approaches 3. | Factorise: (x − 3)(x + 3)/(x − 3). ; For x ≠ 3 this is x + 3. ; Put x = 3. | 6 | near((3.000001**2-9)/.000001,6,1e-3)
Find the limit of (sin 5x)/x as x approaches 0. | Write it as 5 × (sin 5x)/(5x). ; (sin 5x)/(5x) approaches 1. | 5 | near(Math.sin(5e-6)/1e-6,5,1e-6)
# derivatives
Differentiate x³ − 4x + 7. | The derivative of xⁿ is nxⁿ⁻¹. ; x³ gives 3x², −4x gives −4, and 7 gives 0. | 3x² − 4 | slope(x=>x**3-4*x+7,2,3*4-4)
Differentiate x² sin x. | Product rule: (uv)′ = u′v + uv′. ; u = x² and v = sin x. | 2x sin x + x² cos x | slope(x=>x*x*Math.sin(x),1.2,2.4*Math.sin(1.2)+1.44*Math.cos(1.2))
# invtrig
Find the principal value of sin⁻¹(−1/2). | The principal range is [−π/2, π/2]. ; sin(−π/6) = −1/2, and −π/6 is in this range. | −π/6 | near(Math.asin(-.5),-Math.PI/6)
Find tan⁻¹(1/2) + tan⁻¹(1/3). | Since xy = 1/6 < 1, use tan⁻¹[(x + y)/(1 − xy)]. ; (5/6)/(5/6) = 1. ; tan⁻¹ 1 = π/4. | π/4 | near(Math.atan(.5)+Math.atan(1/3),Math.PI/4)
# matrices
If A has rows (1, 2) and (3, 4), and B has rows (2, 0) and (1, 5), find AB. | Row 1: 1×2 + 2×1 = 4 and 1×0 + 2×5 = 10. ; Row 2: 3×2 + 4×1 = 10 and 3×0 + 4×5 = 20. | AB has rows (4, 10) and (10, 20) | 1*2+2*1===4&&2*5===10&&3*2+4*1===10&&4*5===20
# determinants
Find the inverse of the matrix with rows (4, 3) and (5, 4). | Determinant = 4 × 4 − 3 × 5 = 1. ; It is not 0, so the inverse exists. ; Swap the diagonal entries and change the signs of the others, then divide by 1. | Rows (4, −3) and (−5, 4) | 4*4-3*5===1&&4*-3+3*4===0
Find the area of the triangle with corners (0, 0), (6, 0) and (4, 3). | Area = ½ × modulus of x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂). ; = ½ × (0 + 6 × 3 + 0) = 9. | 9 square units | .5*6*3===9
# continuity
Find k so that f(x) = kx + 1 for x ≤ 2 and f(x) = 3x − 1 for x > 2 is continuous at x = 2. | Left limit = f(2) = 2k + 1. ; Right limit = 6 − 1 = 5. ; 2k + 1 = 5, so k = 2. | k = 2 | 2*2+1===3*2-1
Find dy/dx if x² + y² = 25. | Differentiate both sides: 2x + 2y (dy/dx) = 0. ; Solve for dy/dx. | −x/y, for y ≠ 0 | slope(x=>Math.sqrt(25-x*x),3,-3/4)
# appderiv
Find the maximum value of f(x) = 12x − x³ on x > 0. | f′(x) = 12 − 3x² = 0 gives x = 2. ; f″(x) = −6x = −12 at x = 2, which is negative, so this is a maximum. ; f(2) = 24 − 8. | 16 | 12*2-8===16&&12*1.9-1.9**3<16&&12*2.1-2.1**3<16
The radius of a circle grows at 0.5 cm/s. How fast is the area growing when r = 6 cm? | A = πr², so dA/dt = 2πr × dr/dt. ; = 2π × 6 × 0.5. | 6π cm²/s | 2*6*.5===6
# integrals
Find ∫ x eˣ dx. | Integrate by parts with u = x and dv = eˣ dx. ; = x eˣ − ∫ eˣ dx. | eˣ(x − 1) + C | slope(x=>Math.exp(x)*(x-1),1.3,1.3*Math.exp(1.3))
Find the integral of 1/(1 + x²) from 0 to 1. | The antiderivative is tan⁻¹ x. ; tan⁻¹ 1 − tan⁻¹ 0 = π/4 − 0. | π/4 | near(area(x=>1/(1+x*x),0,1),Math.PI/4,1e-6)
# areacurve
Find the area between y = x² and y = 4. | They meet at x = −2 and x = 2. ; Area = ∫ (4 − x²) dx from −2 to 2. ; = [4x − x³/3] = (8 − 8/3) − (−8 + 8/3) = 32/3. | 32/3 square units | near(area(x=>4-x*x,-2,2),32/3,1e-6)
# diffeq
Solve dy/dx = 2xy, given y = 3 when x = 0. | Separate: dy/y = 2x dx. ; Integrate: log y = x² + c. ; So y = Ce^(x²), and y(0) = 3 gives C = 3. | y = 3e^(x²) | slope(x=>3*Math.exp(x*x),.7,1.4*3*Math.exp(.49))
# vectors
Find the angle between a = i + j and b = j + k. | a · b = 0 + 1 + 0 = 1. ; Each vector has length √2. ; cos θ = 1/(√2 × √2) = 1/2. | 60° | near(Math.acos(.5)*180/Math.PI,60)
Find the area of the parallelogram with sides a = 2i + j and b = i + 3j. | a × b = (2 × 3 − 1 × 1)k = 5k. ; The area is the length of a × b. | 5 square units | 2*3-1*1===5
# bayes
Bag 1 has 3 red and 2 black balls. Bag 2 has 1 red and 4 black. A bag is picked at random and a red ball is drawn. Find the probability that it came from Bag 1. | P(red from Bag 1) = 3/5 and P(red from Bag 2) = 1/5. ; Each bag has probability 1/2. ; Bayes' theorem: (1/2 × 3/5) ÷ (1/2 × 3/5 + 1/2 × 1/5). ; = 3/(3 + 1). | 3/4 | near((.5*.6)/(.5*.6+.5*.2),.75)
# binary
Change 13 to binary. | Divide by 2 and note the remainders: 13 → 6 r 1, 6 → 3 r 0, 3 → 1 r 1, 1 → 0 r 1. ; Read the remainders from last to first. | 1101 | (13).toString(2)==='1101'
Change the binary number 10110 to decimal. | Place values from the right: 1, 2, 4, 8, 16. ; 16 + 4 + 2 = 22. | 22 | parseInt('10110',2)===22

# /money
You buy a pencil for ₹7 and a rubber for ₹5 and pay with a ₹20 note. How much change do you get? | Cost = 7 + 5 = ₹12. ; Change = 20 − 12 = ₹8. | ₹8 | 20-7-5===8
# /pattern
What comes next: 2, 5, 8, 11, …? | Each number is 3 more than the last. ; 11 + 3 = 14. | 14 | 11+3===14
# /rational-numbers
Find two rational numbers between 1/3 and 1/2. | Write both with denominator 18: 6/18 and 9/18. ; 7/18 and 8/18 lie between them. ; 8/18 = 4/9. | 7/18 and 4/9 | 1/3<7/18&&7/18<4/9&&4/9<1/2
# /recurring-deposits
Asha deposits ₹500 a month for 12 months at 6% a year. Find the maturity value. | Interest = P × n(n + 1)/(2 × 12) × r/100. ; = 500 × (12 × 13)/24 × 6/100 = 500 × 6.5 × 0.06 = 195. ; Money deposited = 500 × 12 = 6000. ; 6000 + 195. | ₹6,195 | near(500*12*13/24*.06+6000,6195)
# /mid-point-theorem
D and E are the mid-points of AB and AC in triangle ABC, and BC = 14 cm. Find DE. | The line joining the mid-points of two sides is parallel to the third side and half as long. ; DE = 14 ÷ 2. | 7 cm | 14/2===7
# /loci
What is the locus of points equally far from two fixed points A and B? | Any such point P has PA = PB. ; Let M be the mid-point of AB. Triangles PAM and PBM are congruent by SSS. ; So angle PMA = angle PMB = 90°. | The perpendicular bisector of AB
# /circles 9-9
A chord is 8 cm from the centre of a circle of radius 10 cm. Find its length. | The perpendicular from the centre bisects the chord. ; Half chord = √(10² − 8²) = √36 = 6. ; Chord = 2 × 6. | 12 cm | 2*Math.sqrt(100-64)===12
# /chords
A chord is 8 cm from the centre of a circle of radius 10 cm. Find its length. | The perpendicular from the centre bisects the chord. ; Half chord = √(10² − 8²) = √36 = 6. ; Chord = 2 × 6. | 12 cm | 2*Math.sqrt(100-64)===12
# /arithmetic-expressions
Find 18 − 2 × (3 + 4). | Brackets first: 3 + 4 = 7. ; Then multiply: 2 × 7 = 14. ; Then subtract: 18 − 14 = 4. | 4 | 18-2*(3+4)===4
`;
