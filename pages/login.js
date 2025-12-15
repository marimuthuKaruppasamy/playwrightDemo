class Login{

constructor(page){

this.page=page;

this.username='#username';

this.password='#password';

this.submit='#submit'

}

async login(user,pass){

    await this.page.fill(this.username,user);

    await this.page.fill(this.password,pass);

    await this.page.click(this.submit);


}







}

module.exports=Login;