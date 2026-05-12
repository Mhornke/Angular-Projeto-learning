import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Header } from '../header/header';
import { CardI } from '../card-i/card-i';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Header,CardI  ],
  standalone:true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  meuBoolean = false

  receberEstado(valor: boolean){
    this.meuBoolean = valor
    console.log("esta chegando na home");
    
  }
}
