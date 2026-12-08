import DEFAULT_TERMS_AND_CONDITIONS from "../helpers/defaultTerms&Conditions";
import useStore from "../store";

const TermsAndConditions = () => {
    const termsAndConditions = useStore((state) => state.termsAndConditions);
    const handleTermsChange = useStore((state) => state.handleTermsChange);

    return (
        <section className="flex flex-col mt-4" id="terms">
            <label className="text-xl font-medium" htmlFor="termsAndConditions">
                Terms & Conditions
            </label>
            <textarea
                className="text-sm mt-1 p-3 rounded-xl bg-gray-100 focus:outline-none ring-2 ring-transparent focus:ring-blue-600 w-full overflow-y-auto resize-none"
                id="termsAndConditions"
                name="termsAndConditions"
                rows={6}
                value={termsAndConditions.join("\n")}
                onChange={(event) => handleTermsChange(event.target.value.split("\n"))}
                placeholder={DEFAULT_TERMS_AND_CONDITIONS.join("\n")}
            />
        </section>
    );
};

export default TermsAndConditions;
