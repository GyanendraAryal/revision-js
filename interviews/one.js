let l = [1, 2, 3, 4, 5,6]
for (let v of l) {
    l.pop()
}
console.log(l);//[1,2]
//1:- Arrays are non primitive data types, i.e the whole reference is shared when passing values so change are made in the original memory reference.
// 2:- Because the loop starts from 0 as the index of array starts from 0 but the pop deletes the element from last so, on 2nd iteration comes, since the index is in "3" there is no element at last to delete. so the final optput becomes [1,2]
