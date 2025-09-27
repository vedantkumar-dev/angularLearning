import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-get-quote',
  imports: [],
  templateUrl: './get-quote.html',
  styleUrl: './get-quote.css'
})
export class GetQuote {
  // one way to create http dependency
  http = inject(HttpClient);
  cdr = inject(ChangeDetectorRef);

  // creating hhtpclient using dependency injection
  constructor(private http1 : HttpClient){
    this.getAdvicefromConstructor();
  }

  resultFromInjection: any;

  resultFromConstructorInjection = signal<any>(null);

  getAdvice(){
    this.http.get("https://api.adviceslip.com/advice").subscribe((res:any)=>{
      this.resultFromInjection = res.slip;
      this.cdr.detectChanges();
    });
    console.log(this.resultFromInjection);
  }

  getAdvicefromConstructor(){
    this.http.get("https://api.adviceslip.com/advice").subscribe((res:any)=>{
      this.resultFromConstructorInjection.set(res.slip);
    });
    console.log(this.resultFromConstructorInjection());
  }
}
