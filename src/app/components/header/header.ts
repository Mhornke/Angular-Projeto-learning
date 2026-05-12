import { Component } from '@angular/core';
import { DropDown } from '../drop-down/drop-down';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [DropDown],
  templateUrl: './header.html',
 styleUrls: ['./header.css']
})
export class Header {

   constructor(public router: Router) { }

  abasId: {[key: number]:string}={
    1:"meu-portifolio",
    2:"home"
  }
 
  direcionar(id: number) {
    const aba = this.abasId[id]
    
if(aba){
  this.router.navigate([aba])
}
    
  }
}
