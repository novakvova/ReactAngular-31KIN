import {useEffect} from "react";
import axios from "axios";

const HomePage = () => {

    const apiNovaposhta = "";
    const url = "https://api.novaposhta.ua/v2.0/json/";
    //https://developers.novaposhta.ua/view/model/a0cf0f5f-8512-11ec-8ced-005056b2dbe1/method/c0bfb1a3-2a73-11ee-a60f-48df37b921db
    useEffect(() => {
        console.log("Request app");
        try {
            const result = axios.post(url,
                {
                    apiKey: apiNovaposhta,
                    modelName: "AddressGeneral",
                    calledMethod: "getSettlementAreas",
                    methodProperties: {
                        Ref : ""
                    }
                });
            result.then(response =>
            {
                console.log("hello", response.data)
            });
            console.log("result", result);
        }
        catch(e) { console.log("error", e); }

    }, []);
    return (
        <>
            <h1>Головна сторінка</h1>
        </>
    )
}

export default HomePage;