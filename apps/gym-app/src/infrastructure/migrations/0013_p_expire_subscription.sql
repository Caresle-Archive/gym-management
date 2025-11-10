create or replace procedure p_expire_subscriptions()
language plpgsql
as $$
begin
	CREATE TEMP TABLE temp_expired AS
	select 
		subscription_id,
		auto_renew
	from tbl_gm_subscriptions
	where
		end_date::date < current_date
		and LOWER(status::text) <> 'expired';

	create temp table temp_expired_autorenew AS
	SELECT
		subscription_id
	FROM temp_expired
	WHERE
		auto_renew = TRUE;

	-- Update `status` column of expired subscriptions
	UPDATE tbl_gm_subscriptions
	SET status = 'expired'
	where subscription_id in (
		select subscription_id from temp_expired
	);

	-- insert new version of the expired subscriptions
	-- that have `auto_renew` set to true
	insert into tbl_gm_subscriptions(
		client_id, membership_id, status,
		start_date, end_date, price_specified,
		currency_specified, auto_renew
	)
	select
		client_id,
		membership_id,
		'active',
		CURRENT_TIMESTAMP,
		CURRENT_TIMESTAMP + interval '1 month',
		price_specified,
		currency_specified,
		auto_renew
	from tbl_gm_subscriptions
	where subscription_id in (
		select subscription_id from temp_expired_autorenew
	);

	RAISE NOTICE 'Expired: %, Renewed: %',
		(SELECT COUNT(subscription_id) FROM temp_expired),
		(SELECT COUNT(subscription_id) FROM temp_expired_autorenew);

	DROP TABLE IF EXISTS temp_expired;
	DROP TABLE IF EXISTS temp_expired_autorenew;
end;
$$;