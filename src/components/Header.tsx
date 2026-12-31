export const Header: React.FC = () => {
	return (
		<header>
			<div className="flex items-center justify-between mx-4 md:py-12 max-sm:py-4">
				<a href="/">
					<img
						aria-hidden="true"
						src="/icon.png"
						alt=""
						width={40}
						height={40}
						className="rounded-full"
					/>
					<span className="visually-hidden outline-none">ホーム</span>
				</a>
				<nav>
					<a href="/" className="text-gray-950 mr-4">
						ホーム
					</a>
				</nav>
			</div>
		</header>
	);
};
