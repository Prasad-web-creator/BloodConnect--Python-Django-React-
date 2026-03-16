
from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse
from .models import donor,recipient,hospital,bloodbanks
from django.contrib.auth.hashers import make_password,check_password

# Create your views here.

@csrf_exempt
def register(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        username = data.get('userName')
        email = data.get('email')
        password = data.get('password')
        otp = data.get('otp')
        mobile_no = data.get('mobile')
        location = data.get('location')
        blood_group = data.get('bloodGroup')
        user_type = data.get('userType')
        
        if not user_type or not username or not email or not mobile_no or not password or not blood_group or not location:
            return JsonResponse({"error":"Please fill all the fields"})
        
        if donor.objects.filter(email=email).exists() or recipient.objects.filter(email=email).exists() or hospital.objects.filter(email=email).exists() or bloodbanks.objects.filter(email=email).exists():
            return JsonResponse({"error":"Email already registered"})
        
        if user_type == 'donor':
            Donor = donor(
                donar_name = username,
                email = email,
                mobile_no = mobile_no,
                password = make_password(password),
                blood_group = blood_group,
                location = location
            )
            Donor.save()
            return JsonResponse({"message":"Signup Succesfull"})
        elif user_type == 'recipient':
            Recipient = recipient(
                recipient_name = username,
                email = email,
                mobile_no = mobile_no,
                password = make_password(password),
                blood_group = blood_group,
                location = location
            )
            Recipient.save()
            return JsonResponse({"message":"Signup Succesfull"})
        elif user_type == 'hospital':
            Hospital = hospital(
                hospital_name = username,
                email = email,
                mobile_no = mobile_no,
                password = make_password(password),
                location = location
            )
            Hospital.save()
            return JsonResponse({"message":"Signup Succesfull"})
        elif user_type == 'bloodbank':
            Bloodbanks = bloodbanks(
                blood_bank_name = username,
                email = email,
                mobile_no = mobile_no,
                password = make_password(password),
                location = location
            )
            Bloodbanks.save()
            return JsonResponse({"message":"Signup Succesfull"})
        else :
            return JsonResponse({"error":"User Type is Invalid"})
        
    else : return JsonResponse({"error":"Failed to connect Server"})
           
         
@csrf_exempt
def login(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method"})

    data = json.loads(request.body)
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return JsonResponse({"error": "Please fill all the fields"})

    user = None

    if donor.objects.filter(email=email).exists():
        user = donor.objects.get(email=email)
    elif recipient.objects.filter(email=email).exists():
        user = recipient.objects.get(email=email)
    elif hospital.objects.filter(email=email).exists():
        user = hospital.objects.get(email=email)
    elif bloodbanks.objects.filter(email=email).exists():
        user = bloodbanks.objects.get(email=email)
    else:
        return JsonResponse({"error": "Email not registered"})

    if check_password(password, user.password):
        return JsonResponse({"message": "Login successful"})
    else:
        return JsonResponse({"error": "Invalid password"})
        

        
        
