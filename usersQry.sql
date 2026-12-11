
/*UPDATE AspNetUsers 
SET Role = 2  -- 2 = AD in your UserRole enum
WHERE UserName = 'juan'
*/

select * from AspNetUsers 
where 
 UserName like '%juan%' and
--id = 'a106504e-b9a7-482f-986d-b0a1a2acfea4'
--and 
role = 2;

SELECT UserName, IsActive FROM AspNetUsers;