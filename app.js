        let studentsName=[]
        studentsName.push("asadullah")
        studentsName.push("talbiya")
        studentsName.push("fatima")
        studentsName.push("irfa")
        console.log(studentsName);
        
        let studentName=["asadullah" , "talbiya", "fatima"]
        console.log(studentName);
        
        //string array
        let string=["this is a string array"]
        console.log(string);
        let number=[843]//this is a number array
        console.log(number);
        let boolean=[true, false]//this is a boolean array
        console.log(boolean);
        let mixedArray=["string" , 345 , true , false ]//this is a mixed array   
        console.log(mixedArray);
        let qualifications=["SSC","HSC","BCS","BS","BCOM","MS","M. PHIL.","PhD"];
        console.log("Qualifications");
        console.log("1)"+ qualifications[0]);
        console.log("2)"+qualifications[1]);
        console.log("3)"+ qualifications[2]);
        console.log("4)"+ qualifications[3]);
        console.log("5)" +qualifications[4]);
        console.log("6)" +qualifications[5]);
        console.log("7)" +qualifications[6]);
        console.log("8)" +qualifications[7]);

        
        let ask=prompt("Which student's result would you like to see?\n 1) asadullah \n 2) talbiya \n 3) fatima ")
        let childrenName=["asadullah" , "talbiya" , "fatima"]
        let marks=[320 , 230 , 480]
        let totalMarks=500
        if(ask=="asadullah" || ask=="1"){alert("Result \n Name= asadullah \n Marks= "+marks[0] + "\n Percentage= "+ (marks[0] / totalMarks)*100 + "%")}
        else if(ask=="talbiya" || ask=="2"){alert("Result \n Name= talbiya \n Marks= "+marks[1] + "\n Percentage= "+ (marks[1] / totalMarks)*100 + "%")}                                                                          
        else if(ask=="fatima" || ask=="3"){alert("Result \n Name= fatima \n Marks= "+marks[2] + "\n Percentage= "+ (marks[2] / totalMarks)*100 + "%")}
        else{alert("Invalid Approach. Enter the number or the name to view the result")}

        let score=["320" , "730" , "450" , "345"]//sort method
        score.sort()
        console.log(score);

        let cities=alert("CITIES LIST:\n"+["Karachi", "Lahore","Islamabad","Quetta","Peshawar"]+"\n\nSELECTED CITIES:\n"+["Karachi","Islamabad"])
       let arr=alert("Array:\n"+["my","name","is","talbiya"]+"\nString:\nmy name is talbiya")
        //let arr=['This',"is","my","cat"]
        // let ar="This is my cat"
        //alert(arr & ar);
        let fifo=[]
        fifo.push("Apple")
        fifo.push("Banana")
        fifo.push("PineApple")
        console.log(fifo[0]);
        console.log(fifo[1]);
        console.log(fifo[2]);
    
        fifo.reverse();
        console.log(fifo);

        let manufacturers=["Apple" , "Samsung" , "realme" , "redme" , "techno"]
        document.write("Phone Manufacturers List <br><br>")
        document.write("1) "+manufacturers[0]+"<br>")
        document.write("2) "+manufacturers[1]+"<br>")
        document.write("3) "+manufacturers[2]+"<br>")
        document.write("4) "+manufacturers[3]+"<br>")
        document.write("5) "+manufacturers[4]+"<br>")
        document.write("6) "+manufacturers[5]+"<br>")

