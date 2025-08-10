<!-- Create database -->

CREATE DATABASE database_name

create  table customer (
"ID" int8 primary key,
"Name" varchar(50) not null,
"Age" int not null,
"City" char(50),
"Salary" numeric
)

create table customer(
    "coloumnname" data_type constraints
)

contraints are primarykey not null

Types of Constraints:
NOT NULL: Ensures a column cannot contain NULL values. 
UNIQUE: Guarantees that all values in a column are distinct. 
PRIMARY KEY: Uniquely identifies each row in a table. 
FOREIGN KEY: Establishes relationships between tables by referencing the primary key of another table. 
CHECK: Defines conditions that a column must meet. 
DEFAULT: Specifies a default value for a column if no value is provided during insertion. 


insert into customer 
( "ID","Name" , "Age", "City" , "Salary")
values
(1,'sam' , 26 , 'yada' , 26),
(2,'ram' , 29 , 'wada' , 30)


update customer
set "Name" = 'Shyam', "Age" = 66
where "ID" = 2;


delete from customer 
where "ID" = 1;

Alter is use to add delete modify column 


Alter TABLE table_name
ADD column column_name


Alter TABLE table_name
drop column column_name


Alter TABLE table_name
Alter column column_name data_type


DROP TABLE table_name
delete the table

TRUNCATE TABLE table_name
delete all of its content


<!-- select -->

select column_name from table_name

select * from table_name

select distinct column_name from table_name // remove duplicate value , give unique one only

<!-- where-->

select name from classroom where grade = "A"

<!-- operator -->

Types of Operator in SQL
SQL supports following types of operators:

Arithmetic operators
Comparison operators
Logical operators
Operators used to negate conditions
SQL Arithmetic Operators
SQL Arithmetic Operators are used to perform mathematical operations on the numerical values. SQL provides following operators to perform mathematical operations.

Here is a list of all the arithmetic operators available in SQL.

Operator	Description	Example
+	Addition	10 + 20 = 30
-	Subtraction	20 - 30 = -10
*	Multiplication	10 * 20 = 200
/	Division	20 / 10 = 2
%	Modulus	5 % 2 = 1
SQL Comparison Operators
SQL Comparison Operators test whether two given expressions are the same or not. These operators are used in SQL conditional statements while comparing one expression with another and they return a Boolean value which can be either TRUE or FALSE. The result of an SQL comparison operation can be UNKNOWN when one or another operand has it's value as NULL.

Here is a list of all the comparison operators available in SQL.

Operator	Description	Example
=	Equal to	5 = 5 returns TRUE
!=	Not equal	5 != 6 returns TRUE
<>	Not equal	5 <> 4 returns TRUE
>	Greater than	4 > 5 returns FALSE
<	Less than	4 < 5 returns TRUE
>=	Greater than or equal to	4 >= 5 returns FALSE
<=	Less than or equal to	4 <= 5 returns TRUE
!<	Not less than	4 !< 5 returns FALSE
!>	Not greater than	4 !> 5 returns TRUE
SQL Logical Operators
SQL Logical Operators are very similar to comparison operators and they test for the truth of some given condition. These operators return a Boolean value which can be either a TRUE or FALSE. The result of an SQL logical operation can be UNKNOWN when one or another operand has it's value as NULL.

Here is a list of all the logical operators available in SQL.

Operator	Description	Example
ALL	TRUE if all of a set of comparisons are TRUE.	Example
AND	TRUE if all the conditions separated by AND are TRUE.	Example
ANY	TRUE if any one of a set of comparisons are TRUE.	Example
BETWEEN	TRUE if the operand lies within the range of comparisons.	Example
EXISTS	TRUE if the subquery returns one or more records	Example
IN	TRUE if the operand is equal to one of a list of expressions.	Example
LIKE	TRUE if the operand matches a pattern specially with wildcard.	Example
NOT	Reverses the value of any other Boolean operator.	Example
OR	TRUE if any of the conditions separated by OR is TRUE	Example
IS NULL	TRUE if the expression value is NULL.	Example
SOME	TRUE if some of a set of comparisons are TRUE.	Example
UNIQUE	The UNIQUE operator searches every row of a specified table for uniqueness (no duplicates).	Example
SQL Operator Precedence
The operator precedence in SQL is the sequence in which the SQL evaluates the different operators in a given expression. The operators with higher precedence get evaluated first.

Following table lists all SQL operators as per their precedence. The operators with the highest precedence are at the top and the operators with the lowest precedence are at the bottom.

Operator	Operation
+, -	identity, negation
*, /	multiplication, division
+, -	addition, subtraction
=, !=, <, >, <=, >=, IS NULL, LIKE, BETWEEN, IN	Comparison
NOT	logical negation
AND	conjunction
OR	inclusion
Example
Consider the following SQL statement:

Open Compiler
SELECT 20 - 3 * 5;
This will result in the following. Here multiplication operator gets evaluated first and then subtraction happens.

5



<!-- select with and -->

select * from table_name
where age > 18 and gender = "male"


select * from table_name
order By firstname asc


select * from table_name
Limit 5


<!-- functions -->

In SQL, **functions** are reusable blocks of logic that take input, perform operations, and return a result. They’re commonly used to simplify queries, encapsulate business logic, and manipulate data.

---

## 🔹 Types of SQL Functions

### 1. **Built-in Functions**

These are provided by SQL databases out of the box.

#### 🔸 a. **String Functions**

```sql
LOWER('SQL')         -- 'sql'
UPPER('sql')         -- 'SQL'
LENGTH('hello')      -- 5
CONCAT('a', 'b')     -- 'ab'
TRIM('  test  ')     -- 'test'
```

#### 🔸 b. **Numeric Functions**

```sql
ABS(-5)              -- 5
ROUND(10.567, 2)     -- 10.57
CEIL(4.2)            -- 5
FLOOR(4.8)           -- 4
```

#### 🔸 c. **Date/Time Functions**

```sql
CURRENT_DATE         -- 2025-05-24
CURRENT_TIMESTAMP    -- 2025-05-24 15:00:00
DATE_PART('year', NOW())  -- 2025
```

#### 🔸 d. **Aggregate Functions**

Used with `GROUP BY`:

```sql
COUNT(*)             -- number of rows
SUM(price)           -- total price
AVG(score)           -- average score
MAX(age)
MIN(age)
```

---

### 2. **User-Defined Functions (UDFs)**

You can define your own functions to encapsulate logic.

#### 🔹 In PostgreSQL:

```sql
CREATE FUNCTION add_numbers(a INT, b INT)
RETURNS INT AS $$
BEGIN
  RETURN a + b;
END;
$$ LANGUAGE plpgsql;
```

Use it:

```sql
SELECT add_numbers(3, 7);  -- 10
```

#### 🔹 In MySQL:

```sql
DELIMITER //
CREATE FUNCTION add_numbers(a INT, b INT)
RETURNS INT
BEGIN
  RETURN a + b;
END;
//
DELIMITER ;
```

---

## 🔸 When to Use Functions

* Format or transform data in SELECT queries
* Reuse logic across multiple queries
* Reduce query complexity
* Perform calculations or string/date manipulation

---

<!-- group by -->

select mode , count(mode) as mode_transaction from payment
group by (mode)
order by (mode_transaction) asc

select mode , sum(amount) as total from payment
group  by (mode)
order by (total) desc 

# if we want to use any clause with group by we need to use having
select column_name 
from table_name
where condition
group by column_name
having conditions


select mode , sum(amount) as total from payment
group  by (mode)
having sum(amount) > 90
order by (total) desc  

<!-- timestamp function -->

timestamp

TIME HH:MM:SS
DATE YYYY-MM-DD
YEAR YYYY or YY
TIMESTAMP 
TIMESTAMPZ with zone
show timezone
select now()
select timeofday()
select current_time
select current_date

<!-- extract -->

give particular from the date

# select extract(month from date_field) from table_name

year
quarter
month
week
day
hour
minute
dow - day of week
doy - day of year

<!-- join -->

# inner join

select column_names
from table_a
inner join table_b
on table_a.column_name = table_b.column_name

it will work only if column name is same

# left join

select column_names
from table_a
left join table_b
on table_a.column_name = table_b.column_name


# right join

select column_names
from table_a
right join table_b
on table_a.column_name = table_b.column_name

# full outer join

select column_names
from table_a
full outer join table_b
on table_a.column_name = table_b.column_name

<!-- self join -->

in this if we want to extract value or compare from same table

select column_names
from table as T1
join table as t2
on t1.column_name = t2.column_name

<!-- union -->
# same number of columns
# same data type
# same order

select column_names from tableA
union
select column_name from tableB

<!-- union all -->
# may be we get duplicate


<!-- sub query -->
# inner query

select AVG(amount) from payment; 
select * from payment
where amount > (select AVG(amount) from payment);

select customer_id ,amount , mode
from payment
where customer_id IN (select customer_id from payment)

select fristname , lastname
from customer as c
where EXISTS (select customer_id , amount
                from payment p
                where p.customer_id = c.customer_id and amount > 100)

<!-- case statement -->
select customer_id , amount
case
    where amount < 100 then "inexpensive product"
    where amount = 100 then "moderate"
    else "expensive"
end
from payment

<!-- case expression  -->

select customer_id , amount
case amount
    where 500 then "prime"
    where 100 then "plus"
    else "regular"
end as customer_status
from payment


<!-- common table expression cte-->

