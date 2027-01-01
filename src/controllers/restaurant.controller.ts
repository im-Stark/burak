import { T } from '../libs/types/common';
import express, { Request, Response } from 'express';
import MemberService from '../models/Member.service';
import { LoginInput, MemberInput } from '../libs/types/types/member';
import { MemberType } from '../libs/types/enums/member.enum';
const restaurantController: T = {};

restaurantController.goHome = (req: Request, res: Response) => {
    try {
        res.send("Home Page")
        // send / json / redirect / end/ renderf 
    } catch (err) {
        console.log("Error, goHome:", err)
    }
};
restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        res.send("Login Page")
    } catch (err) {
        console.log("Error, getLogin:", err)
    }
};
restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        res.send("Signup Page")
    } catch (err) {
        console.log("Error, getSignup:", err)
    }
};
restaurantController.processLogin = async (req: Request, res: Response) => {
    try {
        console.log('process Login')
        console.log("body:", req.body)
        const input : LoginInput = req.body;

        const memberService = new MemberService();
        const result = await memberService.processLogin(input);

        res.send(result)

    } catch (err) {
        console.log("Error, processLogin:", err)
        res.send(err)
    }
};
restaurantController.processSignup = async (req: Request, res: Response) => {
    try {
        console.log('process Signup')
        console.log('body:', req.body)

        const newMember: MemberInput = req.body;
        newMember.memberType = MemberType.RESTAURANT;

        const memberSerice = new MemberService();
        const result =await memberSerice.processSignup(newMember);

        res.send(result)

    } catch (err) {
        console.log("Error, processSignup:", err);
        res.send(err)
    }
};

export default restaurantController;