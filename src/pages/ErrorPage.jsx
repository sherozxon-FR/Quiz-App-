import { Link, useRouteError } from "react-router-dom";

function ErrorPage() {
    const error = useRouteError();

    return (
        <div className="error-container container">
            <div>
                {error.status === 404 ? (
                    // 404 xatoligi (Link noto'g'ri bo'lsa) uchun matn
                    <h3>
                        404 Error: Page not found. But don't worry, our developers are on a
                        treasure hunt to recover it. Meanwhile, enjoy some virtual tea and
                        biscuits!
                    </h3>
                ) : (
                    // JSX ichidagi xatolik (masalan, Quiz'dagi xato) uchun matn
                    <h3>
                        Oops! Looks like our web page did a somersault and landed in a digital
                        rabbit hole. We're working on untangling the code. Hang tight!
                    </h3>
                )}

                <Link to="/" className="btn">
                    G o To Home
                </Link>
            </div>
        </div>
    );
}

export default ErrorPage;