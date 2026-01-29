import React from 'react';
function Result({secretNum,term})
{
    let result;
    //if term means input box is not empty
    if(term){
if(term>secretNum)
{
    result='Higher';
} else if(term<secretNum)
{
    result='Lower';
} else if(term==secretNum)
{
    result='yipee Correct';
 } else{
    result='Please enter a number';
 }
    }

    return <>
    <h3> You Guessed: {result}</h3>
    </>
}
export default Result;