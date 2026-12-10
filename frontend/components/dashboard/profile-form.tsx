"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { apiRequest } from "@/lib/api-helpers"

interface UserInfo {
  first_name: string
  last_name: string
  email: string
  mobile: string
  is_verified: boolean
}

interface UserInfoFormData {
  first_name: string
  last_name: string
  email: string
}

export function ProfileForm() {
  // User info state
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [isLoadingUserInfo, setIsLoadingUserInfo] = useState(true)
  const [userInfoError, setUserInfoError] = useState<string | null>(null)
  const [userInfoSuccess, setUserInfoSuccess] = useState<string | null>(null)
  const [isUpdatingUserInfo, setIsUpdatingUserInfo] = useState(false)

  // Form data state
  const [formData, setFormData] = useState<UserInfoFormData>({
    first_name: "",
    last_name: "",
    email: "",
  })

  // Password change state
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null)
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [passwordMismatch, setPasswordMismatch] = useState(false)

  // Fetch user info on component mount
  useEffect(() => {
    fetchUserInfo()
  }, [])

  // Update form data when user info is loaded
  useEffect(() => {
    if (userInfo) {
      setFormData({
        first_name: userInfo.first_name || "",
        last_name: userInfo.last_name || "",
        email: userInfo.email || "",
      })
    }
  }, [userInfo])

  // Function to fetch user info
  const fetchUserInfo = async () => {
    setIsLoadingUserInfo(true)
    setUserInfoError(null)

    try {
      const data = await apiRequest<UserInfo>("/v1/users/info")
      setUserInfo(data)
    } catch (err: any) {
      console.error("Error fetching user info:", err)
      setUserInfoError(err.message || "خطا در دریافت اطلاعات کاربر")
    } finally {
      setIsLoadingUserInfo(false)
    }
  }

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  // Function to update user info
  const handleUserInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUserInfoSuccess(null)
    setUserInfoError(null)
    setIsUpdatingUserInfo(true)

    try {
      // Send updated user info to the API
      await apiRequest("/v1/users/edit", {
        method: "PATCH",
        body: JSON.stringify({
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
        }),
      })

      // Update the local user info state
      if (userInfo) {
        setUserInfo({
          ...userInfo,
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
        })
      }

      setUserInfoSuccess("اطلاعات با موفقیت به‌روزرسانی شد")
    } catch (err: any) {
      console.error("Error updating user info:", err)
      setUserInfoError(err.message || "خطا در به‌روزرسانی اطلاعات کاربر")
    } finally {
      setIsUpdatingUserInfo(false)
    }
  }

  // Function to change password
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordError(null)
    setPasswordSuccess(null)
    setPasswordMismatch(false)

    // Check if new password and confirm password match
    if (newPassword !== confirmPassword) {
      setPasswordMismatch(true)
      return
    }

    setIsChangingPassword(true)

    try {
      await apiRequest("/v1/users/change-password", {
        method: "PATCH",
        body: JSON.stringify({
          old_password: oldPassword,
          new_password: newPassword,
        }),
      })

      // Clear password fields and show success message
      setOldPassword("")
      setNewPassword("")
      setConfirmPassword("")
      setPasswordSuccess("رمز عبور با موفقیت تغییر کرد")
    } catch (err: any) {
      console.error("Error changing password:", err)
      setPasswordError(err.message || "خطا در تغییر رمز عبور")
    } finally {
      setIsChangingPassword(false)
    }
  }

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!userInfo) return "کا"

    const firstName = userInfo.first_name || ""
    const lastName = userInfo.last_name || ""

    if (firstName && lastName) {
      return `${firstName[0]}${lastName[0]}`.toUpperCase()
    } else if (firstName) {
      return firstName.substring(0, 2).toUpperCase()
    } else if (userInfo.email) {
      return userInfo.email.substring(0, 2).toUpperCase()
    }

    return "کا"
  }

  return (
    <Tabs defaultValue="profile" className="w-full">
      <TabsList className="grid w-full max-w-md grid-cols-2" dir="rtl">
        <TabsTrigger value="profile">اطلاعات شخصی</TabsTrigger>
        <TabsTrigger value="password">تغییر رمز عبور</TabsTrigger>
      </TabsList>

      <TabsContent value="profile">
        <Card>
          <CardHeader>
            <CardTitle className="text-right">اطلاعات شخصی</CardTitle>
            <CardDescription className="text-right">اطلاعات پروفایل خود را مدیریت کنید</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingUserInfo ? (
              <div className="flex justify-center items-center h-40">
                <LoadingSpinner />
              </div>
            ) : userInfoError ? (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{userInfoError}</AlertDescription>
              </Alert>
            ) : (
              <form onSubmit={handleUserInfoSubmit}>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex flex-col items-center gap-4">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src="/placeholder.svg" alt="تصویر پروفایل" />
                      <AvatarFallback>{getUserInitials()}</AvatarFallback>
                    </Avatar>
                    <Button variant="outline" size="sm">
                      تغییر تصویر
                    </Button>
                  </div>

                  <div className="space-y-4 flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2 md:order-2">
                        <Label htmlFor="last_name" className="block text-right">
                          نام خانوادگی
                        </Label>
                        <Input
                          id="last_name"
                          value={formData.last_name}
                          onChange={handleInputChange}
                          className="text-right"
                          dir="rtl"
                        />
                      </div>
                      <div className="space-y-2 md:order-1">
                        <Label htmlFor="first_name" className="block text-right">
                          نام
                        </Label>
                        <Input
                          id="first_name"
                          value={formData.first_name}
                          onChange={handleInputChange}
                          className="text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="block text-right">
                        ایمیل
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="text-right"
                        dir="rtl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mobile" className="block text-right">
                        شماره موبایل
                      </Label>
                      <div className="relative">
                        <Input
                          id="mobile"
                          value={userInfo?.mobile || ""}
                          className="text-right"
                          dir="rtl"
                          disabled={userInfo?.is_verified === true}
                        />
                        {userInfo?.is_verified && (
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-md">تایید شده</span>
                          </div>
                        )}
                      </div>
                      {userInfo?.is_verified ? (
                        <p className="text-xs text-muted-foreground mt-1">
                          شماره موبایل شما تایید شده است و قابل تغییر نیست.
                        </p>
                      ) : (
                        <p className="text-xs text-muted-foreground mt-1">شماره موبایل شما هنوز تایید نشده است.</p>
                      )}
                    </div>
                  </div>
                </div>

                {userInfoSuccess && (
                  <Alert className="mt-4 bg-green-50 text-green-800 border-green-200">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <AlertDescription>{userInfoSuccess}</AlertDescription>
                  </Alert>
                )}

                {userInfoError && (
                  <Alert variant="destructive" className="mt-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{userInfoError}</AlertDescription>
                  </Alert>
                )}

                <div className="mt-6 flex justify-end">
                  <Button type="submit" disabled={isUpdatingUserInfo}>
                    {isUpdatingUserInfo ? "در حال ذخیره..." : "ذخیره تغییرات"}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="password">
        <Card>
          <CardHeader>
            <CardTitle className="text-right">تغییر رمز عبور</CardTitle>
            <CardDescription className="text-right">رمز عبور خود را تغییر دهید</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="old-password" className="block text-right">
                    رمز عبور فعلی
                  </Label>
                  <Input
                    id="old-password"
                    type="password"
                    className="text-right"
                    dir="rtl"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-password" className="block text-right">
                    رمز عبور جدید
                  </Label>
                  <Input
                    id="new-password"
                    type="password"
                    className="text-right"
                    dir="rtl"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="block text-right">
                    تکرار رمز عبور جدید
                  </Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    className={`text-right ${passwordMismatch ? "border-red-500" : ""}`}
                    dir="rtl"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value)
                      setPasswordMismatch(false)
                    }}
                    required
                  />
                  {passwordMismatch && (
                    <p className="text-sm text-red-500 mt-1">رمز عبور جدید و تکرار آن مطابقت ندارند</p>
                  )}
                </div>
              </div>

              {passwordError && (
                <Alert variant="destructive" className="mt-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{passwordError}</AlertDescription>
                </Alert>
              )}

              {passwordSuccess && (
                <Alert className="mt-4 bg-green-50 text-green-800 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <AlertDescription>{passwordSuccess}</AlertDescription>
                </Alert>
              )}

              <div className="mt-6 flex justify-end">
                <Button type="submit" disabled={isChangingPassword}>
                  {isChangingPassword ? "در حال ذخیره..." : "تغییر رمز عبور"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
