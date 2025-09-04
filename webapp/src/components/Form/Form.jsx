import Button from '../Button';
import { Form as FormBase} from 'radix-ui';
import "./form.scss";

export const Form = ({ className="",submitText,submitIcon,children,isLoading, ...rest}) => {
  return (
     <FormBase.Root className={`form ${className}`} {...rest}>
        <div className="fields">
          {children}
        </div>
        <FormBase.Submit asChild>
          <Button
            className="submit"
            type="submit"
            text={submitText}
            Icon={submitIcon}
            isLoading={isLoading}
          />
        </FormBase.Submit>
      </FormBase.Root>
  )
}
