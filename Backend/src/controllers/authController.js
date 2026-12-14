
import cookie from "cookies"
import { genrateToken } from "../../utils/token.js"
import userModel from "../models/user.js"


export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) return res.status(400).json({
            success: false,
            message: "fleids are required"
        })
        const user = await userModel.findOne({ email }).select("+password")

        if (!user) return res.status(404).json({
            success: false,
            message: "user not found"
        })

        if (!user.password || user.authProvider === "google" || user.authProvider === "sso")
            return res.status(400).json({
                success: false,
                message: "continues with google or sso"
            })

        const isComparePassword = await user.comparepass(password)

        if (!isComparePassword)
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });

        const accessToken = genrateToken(user._id, "15m")
        const refreshToken = genrateToken(user._id, "7d")

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            maxAge: 15 * 60 * 1000,
            secure: false,
            sameSite: "strict"
        })
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            secure: false,
            sameSite: "strict"
        })

        let userData = user.toObject()

        delete userData.password

        return res.status(200).json({
            success: true,
            message: "user logged in",
            data: userData
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "internal server error",
            error
        })
    }
}

export const registerController = async (req, res) => {
    try {
        const { fullName, email, password, agreedToTerms} = req.body
        if (!fullName || !email || !password) return res.status(400).json({
            success: false,
            message: "fleids are required"
        })
        const existingUser = await userModel.findOne({ email })
        if (existingUser) return res.status(409).json({
            success: false,
            message: "User already exists with this email"
        })
        const user = await userModel.create({
            fullName,
            email,
            password,
            agreedToTerms
        })
        const accessToken = genrateToken(user._id, "15m")
        const refreshToken = genrateToken(user._id, "7d")

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            maxAge: 15 * 60 * 1000,
            secure: false,
            sameSite: "strict"
        })
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            secure: false,
            sameSite: "strict"
        })
        const userData = user.toObject();
        delete userData.password;
        return res.status(200).json({
            success: true,
            message: "user logged in",
            data: userData
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "internal server error",
            error
        })
    }
}

export const getMeController = async (req,res)=>{
    try {
        const userId = req.user.id
        if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: user not found in request",
      });
    }

    const user = await userModel.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
      data: user,
    });
        
    } catch (error) {
        console.log(error)
         return res.status(500).json({
            success: false,
            message: "internal server error",
            error
        })
    }
}