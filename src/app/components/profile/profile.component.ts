import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProfileService } from '../../core/services/profile.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  private readonly _ProfileService = inject(ProfileService);
  private readonly _formBuilder = inject(FormBuilder);
  private readonly _router = inject(Router);

  msgError: string = "";
  isLoading: boolean = false;

  // تأكدي من تطابق أسماء الحقول هنا مع ما هو موجود في الـ HTML (Case-sensitive)
  profileForm: FormGroup = this._formBuilder.group({
    NationalID: [null, [Validators.required, Validators.pattern(/^[0-9]{14}$/)]],
    Faculty: [null, [Validators.required]],
    GraduationYear: [null, [Validators.required, Validators.min(2000)]],
    Gender: [null, [Validators.required]]
  });

 profileSubmit(): void {
  if (this.profileForm.valid) {
    this.isLoading = true;
    
    // جرب إرسال البيانات مباشرة بدون 'dto' إذا كان السيرفر يتوقعها هكذا
    // وإذا ظل الخطأ، جرب إرسالها داخل 'dto' ولكن بأسماء الحقول الصحيحة
    const requestBody = {
      NationalID: this.profileForm.value.NationalID,
      Faculty: this.profileForm.value.Faculty,
      GraduationYear: this.profileForm.value.GraduationYear.toString(),
      Gender: this.profileForm.value.Gender
    };

    console.log("البيانات المرسلة حالياً:", requestBody);

    this._ProfileService.completeProfile(requestBody).subscribe({
      next: (res) => {
        localStorage.setItem('userToken', res.token || res.data?.token);
        this._router.navigate(['/home']);
        this.isLoading = false;
      },
      error: (err) => {
        console.error("الخطأ:", err.error);
        this.msgError = "حدث خطأ في البيانات";
        this.isLoading = false;
      }
    });
  }
}
}