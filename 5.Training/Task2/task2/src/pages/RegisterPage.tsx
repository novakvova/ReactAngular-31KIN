import type {IRegisterForm} from "../types/IRegisterForm.ts";
import {Button, Form, Input} from "antd";
import {useNavigate} from "react-router-dom";
import {useState} from "react";

const RegisterPage = () =>
{
    const [form] = Form.useForm<IRegisterForm>();
    const navigate = useNavigate();
    const [myFileUpload, seMyFileUpload] = useState<File|null>(null);


    const onSubmitHandler = (values: IRegisterForm) => {
        console.log("values", values);
        navigate("/");
    }
    const normFile = (e: any) => {
        console.log("Upload event", e);
    }

    return (
        <>
            <div className="flex min-h-full flex-col justify-center px-6 py-2 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <h2 className="text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                        Реєстрація
                    </h2>
                </div>

                <div className="mt-4 sm:mx-auto sm:w-full sm:max-w-sm">
                    <Form form={form}
                    onFinish={onSubmitHandler}
                    layout="vertical">
                        <Form.Item<IRegisterForm>
                            label={"Прізвище"}
                            name={"lastName"}
                            rules={[{required: true, "message": "Вкажіть прізвище"}]}>
                            <Input />
                        </Form.Item>

                        <Form.Item<IRegisterForm>
                            label={"Ім'я"}
                            name={"firstName"}
                            rules={[{required: true, "message": "Вкажіть ім'я"}]}>
                            <Input />
                        </Form.Item>

                        <Form.Item<IRegisterForm>
                            label={"Побатькові"}
                            name={"middleName"}
                            rules={[{required: true, "message": "Вкажіть побатькові"}]}>
                            <Input />
                        </Form.Item>

                        <Form.Item<IRegisterForm>
                            label={"Електронна пошта"}
                            name={"email"}
                            rules={[{required: true, "message": "Вкажіть пошту"}]}>
                            <Input />
                        </Form.Item>

                        <Form.Item<IRegisterForm>
                            label={"Телефон"}
                            name={"phone"}
                            rules={[{required: true, "message": "Вкажіть телефон"}]}>
                            <Input />
                        </Form.Item>

                        <Form.Item<IRegisterForm>
                            label={"Пароль"}
                            name={"password"}
                            rules={[{required: true, "message": "Вкажіть пароль"}]}>
                            <Input.Password placeholder={"Вкажіть пароль"} />
                        </Form.Item>

                        <Form.Item<IRegisterForm>
                            label={"Підтвердження паролю"}
                            name={"confirmPassword"}
                            rules={[{required: true, "message": "Вкажіть підтвердження пароль"}]}>
                            <Input.Password placeholder={"Вкажіть пароль"} />
                        </Form.Item>

                        <div className={"pt-4 flex justify-center"}>
                            <Form.Item label={null}>
                                <Button type="primary" htmlType="submit">
                                    Реєстрація
                                </Button>
                            </Form.Item>
                        </div>

                    </Form>
                </div>
            </div>
        </>
    )
}

export default RegisterPage;