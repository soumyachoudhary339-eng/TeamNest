import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import{useDispatch} from "react-redux"
import { loginEmployee, registerEmployee } from "../state/auth/authAction";
export let useAuth=()=>{
const dispatch = useDispatch()
const navigate= useNavigate()

 const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()
const onRegisterSubmit = async (data) => {
    console.log("Register payload:", data)
    try {
      const payload = {
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        agreedToTerms: data.terms,
      };
      await dispatch(registerEmployee(payload)).unwrap();
      navigate("/Home");
    } catch (error) {
      console.error("Register error:", error);
    }
  };
  
const onLoginSubmit = async(data) => {
  await dispatch(loginEmployee(data)).unwrap();
      navigate("/Home");
  };
  return { 
    register,
    handleSubmit, 
    watch,
    errors,
    isSubmitting,
    onRegisterSubmit,
    onLoginSubmit,
    navigate
    };
};