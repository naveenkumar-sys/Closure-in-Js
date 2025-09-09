//closure function example 

function outer(){	        //creating parent function called outer
    let a=10;
    function inner(){	    //creating a child function called inner 
        let b=20;
        return a+b;		    // access a from outside of the function(outer)
    }
    return inner; 		    // returning function itself
    }
    let result=outer(); 	//return value and assignment and function call
    console.log(result());	// print 30 has output







