import * as React from "react";
import { HoverCard as HoverCardBase } from "radix-ui";
import "./hoverCard.scss"
const HoverCard = ({trigger,className,children,...rest}) => (
	<HoverCardBase.Root>
		<HoverCardBase.Trigger asChild>
			{trigger}
		</HoverCardBase.Trigger>
		<HoverCardBase.Portal>
			<HoverCardBase.Content {...rest}
				className="hover_card"
				sideOffset={5}
			>
				{children}

				<HoverCardBase.Arrow className="hover_card_arrow" />
			</HoverCardBase.Content>
		</HoverCardBase.Portal>
	</HoverCardBase.Root>
);

export {HoverCard};