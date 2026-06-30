import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { __values } from 'tslib';
import { CustomRegex } from './consts/validators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
   title = 'reactive_form';
  registrationForm!:FormGroup
  constructor(){

  }
  ngOnInit(): void {
    this.createForm();
    this.setConfirmPassState()
    this.passWordHnadler();
   
  }
 
  createForm(){
    this.registrationForm=new FormGroup({
    personalInfo: new FormGroup({

        firstname: new FormControl(
          null,
          [Validators.required, Validators.minLength(2), Validators.maxLength(50)]
        ),

        lastname: new FormControl(
          null,
          [Validators.required, Validators.minLength(2), Validators.maxLength(50)]
        ),

        phone: new FormControl(
          null,
          [
            Validators.required,
            Validators.pattern(/^[6-9]\d{9}$/)
          ]
        )

      }),

      account:new FormGroup({
        email:new FormControl(null,[Validators.required,
          Validators.pattern( /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),]),
        
        password:new FormControl(null,[Validators.required,
          Validators.minLength(8),
           Validators.pattern(CustomRegex.password)]) ,
        
        confirmPassword:new FormControl({
          value:null,
          disabled:true
      })
      }),

      profile:new FormGroup({
        bio:new FormControl(null,[Validators.required,Validators.maxLength(200)]),
        website:new FormControl(null,[Validators.required,Validators.pattern(/^(https?:\/\/)?([\w\-]+\.)+[a-zA-Z]{2,}(\/.*)?$/)])
      })

    })

  }

  onAddForm(){
    if(this.registrationForm.invalid){
      this.registrationForm.markAllAsTouched()
    }else{
    let formData = this.registrationForm.value;
    console.log(formData);
    }
  }

  get f(){
    return (this.registrationForm.get('personalInfo') as FormGroup).controls
  }

  get account(){
    return (this.registrationForm.get('account') as FormGroup).controls
  }

  get profile(){
    return (this.registrationForm.get('profile') as FormGroup).controls
  }

   setConfirmPassState(){
   this.account['password'].valueChanges.subscribe(() => {

  if (this.account['password'].valid) {
    this.account['confirmPassword'].enable();
  } else {
    this.account['confirmPassword'].reset();
    this.account['confirmPassword'].disable();
  }

});
 }

  passWordHnadler(){
     this.account['confirmPassword'].valueChanges.subscribe(confirmPasswordValue=>{
        let passwordValue=this.account['password'].value;
        if(passwordValue===confirmPasswordValue){
          this.account['confirmPassword'].setErrors(null);
        }else{
          this.account['confirmPassword'].setErrors({
            passwordMatch:'password and confirm password should be same'
          })
        }
    })
  }

 
}