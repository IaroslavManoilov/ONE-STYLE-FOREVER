<template>
  <section class='container-page pt-8'>
    <div class='grid lg:grid-cols-2 gap-4 items-start'>
      <div class='card p-6 md:p-10'>
        <h1 class='text-2xl md:text-3xl font-black'>{{ $t('contacts.title') }}</h1>
        <p class='mt-2 text-slate-600'>{{ $t('contacts.subtitle') }}</p>

        <div class='mt-6 grid gap-3'>
          <div class='card p-5'>
            <div class='text-sm text-slate-500'>{{ $t('contacts.locationLabel') }}</div>
            <div class='font-semibold mt-1'>{{ $t('contacts.location') }}</div>
          </div>

          <div class='card p-5'>
            <div class='text-sm text-slate-500'>{{ $t('contacts.messengers') }}</div>
            <div class='font-semibold mt-1'>+373 68 514 544</div>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  </section>
</template>
