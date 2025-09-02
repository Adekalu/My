function Mee(){
    const Username = document.up.Username.value;
    const Password = document.up.Password.value;

    if(Username == "" || Username==null){
        alert('Username cannot be Empty')
        return false;
    }

    else if(Password==""){
        alert('Password cannot be empty')
        return false;
    }

    else{
        alert('Successfully.');
    }
}