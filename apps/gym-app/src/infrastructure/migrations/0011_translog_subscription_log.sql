/**
* Migration: 0011_translog_subscription_log.sql
* Description: Create function to insert subscription log into translog table and trigger to call it after insert on subscriptions table
*/

create or replace function f_insert_subscription_log(
	p_subscription_id int
)
returns void as $$
begin
	insert into tbl_gm_translog_subscriptions
	(
		client_name,
		email,
		phone,
		membership,
		price,
		currency,
		subscription_start_date,
		subscription_end_date,
		subscription_status,
		auto_renew,
		payment_status,
		payment_date
	)
	select
		client->>'name' client_name,
		client->>'email' email,
		client->>'phone' phone,
		membership->>'name' membership,
		coalesce(price_specified, (membership->>'price')::float, 0.0) price,
		currency_specified currency,
		start_date subscription_start_date,
		end_date subscription_end_date,
		status subscription_status,
		auto_renew,
		'RIGHT NOW NOT IMPLEMENTED PAYMENT VALIDATION WITH PAYMENTS TRANSLOG' payment_status,
		CURRENT_TIMESTAMP payment_date
	from v_gm_subscriptions
	where subscription_id = p_subscription_id;
end
$$ language plpgsql;

create or replace function tf_insert_subscription_translog()
returns trigger as $$
begin
    perform f_insert_subscription_log(NEW.subscription_id);
    return NEW;
end;
$$ language plpgsql;

create trigger t_subscriptions_translog
    after insert or update on tbl_gm_subscriptions
    for each row
    execute function tf_insert_subscription_translog();