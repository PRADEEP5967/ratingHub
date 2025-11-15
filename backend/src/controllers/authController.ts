import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { hashPassword, comparePassword } from "../utils/password";
import { signToken } from "../utils/jwt";
import { loginSchema, signupSchema, updatePasswordSchema } from "../validation/schemas";
import { AuthRequest } from "../middleware/auth";

export async function signup(req: Request, res: Response) {
  console.log('Signup request received:', req.body);
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) {
    console.log('Validation failed:', parsed.error.flatten());
    return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  }
  
  const { name, email, address, password, role } = parsed.data;
  console.log('Validated data:', { name, email, address, role });
  
  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      console.log('Email already registered:', email);
      return res.status(400).json({ message: "Email already registered" });
    }
    
    console.log('Hashing password...');
    const hashed = await hashPassword(password);
    console.log('Password hashed successfully');
    
    console.log('Creating user...');
    const user = await prisma.user.create({ data: { name, email, address, password: hashed, role: (role || "user") as any } });
    console.log('User created successfully:', user.id);
    
    const token = signToken({ id: user.id, role: user.role });
    console.log('Token generated successfully');
    
    return res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, address: user.address, role: user.role } });
  } catch (error) {
    console.error('Signup error:', error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function checkEmail(req: Request, res: Response) {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }
  
  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    return res.json({ exists: !!existing });
  } catch (error) {
    console.error('Check email error:', error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const ok = await comparePassword(password, user.password);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });
  const token = signToken({ id: user.id, role: user.role });
  return res.json({ token, user: { id: user.id, name: user.name, email: user.email, address: user.address, role: user.role } });
}

export async function updatePassword(req: AuthRequest, res: Response) {
  const parsed = updatePasswordSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Validation failed", errors: parsed.error.flatten() });
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  const { currentPassword, newPassword } = parsed.data;
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) return res.status(404).json({ message: "User not found" });
  const ok = await comparePassword(currentPassword, user.password);
  if (!ok) return res.status(400).json({ message: "Current password is incorrect" });
  const hashed = await hashPassword(newPassword);
  await prisma.user.update({ where: { id: user.id }, data: { password: hashed } });
  return res.json({ message: "Password updated" });
}

export async function getCurrentUser(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json({ id: user.id, name: user.name, email: user.email, address: user.address, role: user.role });
}
